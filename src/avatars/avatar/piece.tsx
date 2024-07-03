import { AvatarDesignData, PieceId, Pieces, PieceVariantId } from "../data";

import { PieceTransforms } from "./piece-transforms";
import { AvatarProvider, useAvatarDesign, useAvatarPrefix } from "./context";

export type AvatarDesignPieceProps = {
  /** Render piece with a given design as context */
  design: AvatarDesignData;

  pieceId: PieceId;
  variantId: PieceVariantId;

  /** Preview how a different modifier would look */
  modifierPieceId?: PieceId;

  /** Preview how a different modifier would look */
  modifierVariantId?: PieceVariantId;

  /** Visibility mode */
  visibility?: boolean;
};

/**
 * An individual piece for an avatar design
 */
export function AvatarDesignPiece({
  design,
  ...props
}: AvatarDesignPieceProps) {
  return (
    <AvatarProvider design={design}>
      <InnerAvatarPiece {...props} />
    </AvatarProvider>
  );
}

function InnerAvatarPiece({
  pieceId: chosenPieceId,
  variantId: chosenVariantId,
  modifierPieceId,
  modifierVariantId,
  visibility,
}: Omit<AvatarDesignPieceProps, "design">) {
  const prefix = useAvatarPrefix();
  const design = useAvatarDesign();

  const defs = Object.entries(design).map(([pieceId, variantId]) => {
    const piece = Pieces[pieceId as PieceId];
    if (!piece) {
      return null;
    }

    let variant = piece.variants[variantId as PieceVariantId];

    // If the current pieceId is chosenPieceId or modifierPieceId we should override the variant
    if (pieceId === chosenPieceId) {
      variant = piece.variants[chosenVariantId as PieceVariantId];
    }

    if (pieceId === modifierPieceId) {
      variant = piece.variants[modifierVariantId as PieceVariantId];
    }

    const { Component } = variant;
    if (!Component) {
      return null;
    }

    return <Component key={pieceId} />;
  });

  const transformObj = PieceTransforms[modifierPieceId || chosenPieceId];
  const transform = `translate(${transformObj.translateX || 0} ${
    transformObj.translateY || 0
  }) scale(${transformObj.scale || 1.0})`;
  const renderColor =
    (!modifierPieceId || modifierPieceId === chosenPieceId) &&
    chosenPieceId.endsWith("Color");

  let renderModifierForVisibility = null;
  if (visibility) {
    // when in visibility mode, render the modifier as a color for nose and ears
    if (["nose", "ears"].includes(chosenPieceId)) {
      if (modifierPieceId === "skinColor") {
        renderModifierForVisibility = "skinColor";
      }
    }
  }

  const needsBackground = ["nose", "mouth", "ears", "eyes"].includes(
    chosenPieceId,
  );

  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        {defs}
        {renderColor && (
          <circle
            id={`${prefix}${chosenPieceId}`}
            cx={50}
            cy={50}
            r={40}
            fill={`url(#${prefix}${chosenPieceId}Pattern)`}
          />
        )}
        {renderModifierForVisibility && (
          <circle
            id={`${prefix}${renderModifierForVisibility}`}
            cx={50}
            cy={50}
            r={40}
            fill={`url(#${prefix}${renderModifierForVisibility}Pattern)`}
          />
        )}
      </defs>

      {visibility && needsBackground && (
        <circle cx={50} cy={50} r={40} fill="#e2e8f0" />
      )}

      {!renderModifierForVisibility && (
        <>
          {chosenPieceId === "hair" ? (
            <>
              <use href={`#${prefix}hairBack`} transform={transform} />
              <use href={`#${prefix}hairFront`} transform={transform} />
            </>
          ) : (
            <use href={`#${prefix}${chosenPieceId}`} transform={transform} />
          )}
        </>
      )}

      {renderModifierForVisibility && (
        <use href={`#${prefix}${renderModifierForVisibility}`} />
      )}
    </svg>
  );
}
