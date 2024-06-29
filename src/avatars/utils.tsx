import Color from "color";
import ReactDOMServer from "react-dom/server";

import { AvatarDesignData, Pieces } from "./data";
import {
  AvatarDesign,
  AvatarDesignProps,
  AvatarDesignPiece,
  AvatarDesignPieceProps,
  AvatarStyle,
} from "./avatar";

/**
 * Renders an avatar to an svg string
 *
 * Only available on web/backend
 */
export function renderAvatarToSvg(props: AvatarDesignProps): string {
  return ReactDOMServer.renderToStaticMarkup(<AvatarDesign {...props} />);
}

/**
 * Renders an avatar piece to an svg string
 *
 * Only available on web/backend
 */
export function renderPieceToSvg(props: AvatarDesignPieceProps): string {
  return ReactDOMServer.renderToStaticMarkup(<AvatarDesignPiece {...props} />);
}

/**
 * Renders an avatar to a PNG and downloads it
 */
export function downloadAvatar(design: AvatarDesignData, size: number = 500) {
  // render avatar to canvas
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d")!;

  // throw on a slightly lighter color background
  const backdropColor =
    Pieces.backdropColor.variants[design.backdropColor].color;
  const backgroundColor = Color(backdropColor).lighten(0.15);
  const svg = ReactDOMServer.renderToStaticMarkup(
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={canvas.width}
      height={canvas.height}
    >
      <rect width="100%" height="100%" fill={backgroundColor.hex()} />

      <foreignObject width="100%" height="95%">
        <AvatarDesign design={design} avatarStyle={AvatarStyle.Circle} />
      </foreignObject>
    </svg>,
  );

  const image = new Image();
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

  const fileName = "agori-avatar.png";
  const mimeType = "image/png";

  image.onload = () => {
    context.drawImage(image, 0, 0);

    // share the image if we can, otherwise download it
    if (
      navigator.canShare &&
      navigator.canShare({
        files: [new File([], fileName, { type: mimeType })],
      })
    ) {
      // share image
      canvas.toBlob((blob) => {
        navigator.share({
          files: [new File([blob!], fileName, { type: mimeType })],
        });
      });
    } else {
      // download image by faking a click on a link
      const a = document.createElement("a");
      a.href = canvas.toDataURL(mimeType);
      a.download = fileName;
      a.click();
    }
  };
}
