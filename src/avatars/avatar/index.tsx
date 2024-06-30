import { AvatarDesignData, PieceId, Pieces, PieceVariantId } from "../data";

import { AvatarProvider, useAvatarDesign, useAvatarPrefix } from "./context";

export * from "./piece";

export enum AvatarStyle {
  Transparent = "Transparent",
  Circle = "Circle",
}

export type AvatarDesignProps = {
  design: AvatarDesignData;
  avatarStyle?: AvatarStyle;
};

/**
 * Renders an avatar design
 */
export function AvatarDesign({
  design,
  avatarStyle = AvatarStyle.Circle,
}: AvatarDesignProps) {
  return (
    <AvatarProvider design={design}>
      <InnerAvatar avatarStyle={avatarStyle} />
    </AvatarProvider>
  );
}

function InnerAvatar({ avatarStyle }: Omit<AvatarDesignProps, "design">) {
  const design = useAvatarDesign();
  const prefix = useAvatarPrefix();

  const defs = Object.entries(design).map(([pieceId, variantId]) => {
    const piece = Pieces[pieceId as PieceId];
    if (!piece) {
      return null;
    }

    const { Component } = piece.variants[variantId as PieceVariantId];
    if (!Component) {
      return null;
    }

    return <Component key={pieceId} />;
  });

  const isCircle = avatarStyle === AvatarStyle.Circle;

  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMax meet"
    >
      <defs>
        {defs}
        <mask id={`${prefix}backdropCircle`}>
          <circle cx={50} cy={60} r={40} fill="white" />
        </mask>
        <mask id={`${prefix}backdrop`}>
          <circle cx={50} cy={60} r={40} fill="white" />
          <rect width="100%" height="50%" fill="white" />
        </mask>
      </defs>
      {isCircle && (
        <rect
          fill={Pieces.backdropColor.variants[design.backdropColor].color!}
          width={100}
          height={100}
          mask={`url(#${prefix}backdropCircle)`}
        />
      )}
      <g mask={isCircle ? `url(#${prefix}backdrop)` : undefined}>
        <use
          href={`#${prefix}hairBack`}
          mask={
            design.hat === "None" ? undefined : `url(#${prefix}hairBackMask)`
          }
        />
      </g>
      {!["Hijab", "Turban"].includes(design.hat) && (
        <use href={`#${prefix}ears`} />
      )}
      <use
        href={`#${prefix}face`}
        mask={isCircle ? `url(#${prefix}backdrop)` : undefined}
      />
      <use href={`#${prefix}mouth`} />
      <use href={`#${prefix}eyes`} />
      <use href={`#${prefix}nose`} />
      <use href={`#${prefix}eyeWear`} />
      <use href={`#${prefix}eyebrows`} />
      <use
        href={`#${prefix}shirt`}
        mask={isCircle ? `url(#${prefix}backdrop)` : undefined}
      />

      {/* Hijab is special */}
      {design.hat === "Hijab" ? (
        <>
          <use href={`#${prefix}hat`} />
          <use
            href={`#${prefix}hairFront`}
            mask={`url(#${prefix}hairFrontMask)`}
          />
          <use href={`#${prefix}facialHair`} />
        </>
      ) : (
        <>
          <use href={`#${prefix}facialHair`} />
          <use
            href={`#${prefix}hairFront`}
            mask={
              design.hat === "None" ? undefined : `url(#${prefix}hairFrontMask)`
            }
          />
          <use href={`#${prefix}hat`} />
        </>
      )}
    </svg>
  );
}
