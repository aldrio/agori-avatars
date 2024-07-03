import {
  AvatarDesignData,
  AvatarDesignPiece,
  AvatarDesignPieceProps,
  Piece,
  PieceId,
  PieceVariantId,
  Pieces,
  TopLevelPieceTypeIds,
} from "../avatars";
import { cn } from "../utils/cn";

import { NavigationIcons } from "./icons";
import { Pager } from "./pager";
import { Scroller } from "./scroller";

export interface EditorProps {
  className?: string;
  design: AvatarDesignData;
  onDesignChange: (design: AvatarDesignData) => void;
}

export function Editor({ className, design, onDesignChange }: EditorProps) {
  return (
    <div className={className}>
      <Pager
        pages={TopLevelPieceTypeIds.map((pieceId) => ({
          key: pieceId,
          iconSrc: NavigationIcons[pieceId]!,
          page: (
            <PieceOptions
              pieceId={pieceId}
              design={design}
              onDesignChange={onDesignChange}
            />
          ),
        }))}
      />
    </div>
  );
}

export interface PieceOptionsProps {
  pieceId: PieceId;
  design: AvatarDesignData;
  onDesignChange: (design: AvatarDesignData) => void;
}

/**
 * A set of options for customizing a specific piece of the avatar
 */
export function PieceOptions({
  pieceId,
  design,
  onDesignChange,
}: PieceOptionsProps) {
  const piece = Pieces[pieceId];

  const selectedPieceVariantId = design[pieceId];
  const selectedPiece = piece.variants[selectedPieceVariantId];

  return (
    <div className="w-full h-full flex flex-col">
      <div className="grow grid grid-cols-3 sm:grid-cols-4 overflow-y-scroll scrollbar-hide p-4 gap-4 content-start">
        {Object.values(piece.variants).map((variant) => (
          <PieceToggle
            key={`${pieceId}-${variant.id}`}
            active={variant.id === selectedPieceVariantId}
            onPress={() => onDesignChange({ ...design, [pieceId]: variant.id })}
            design={design}
            pieceId={pieceId}
            variantId={variant.id}
          />
        ))}
      </div>
      {/* Render smaller panes for each modifier piece */}
      {selectedPiece.modifiers
        .map<[PieceId, Piece]>((pieceId) => [pieceId, Pieces[pieceId]])
        .map(([modifierPieceId, modifierPiece]) => (
          <Scroller
            key={modifierPieceId}
            horizontal
            className="shrink-0 border-t-2 overscroll-contain h-24 sm:h-32"
          >
            <div className="h-full flex flex-row p-4 gap-4">
              {Object.values(modifierPiece.variants).map((variant) => (
                <PieceToggle
                  key={`${selectedPieceVariantId}-${variant.id}`}
                  onPress={() =>
                    onDesignChange({
                      ...design,
                      [modifierPieceId]: variant.id,
                    })
                  }
                  active={variant.id === design[modifierPieceId]}
                  design={design}
                  pieceId={pieceId}
                  variantId={selectedPieceVariantId}
                  modifierPieceId={modifierPieceId}
                  modifierVariantId={variant.id}
                />
              ))}
            </div>
          </Scroller>
        ))}
    </div>
  );
}

export interface PieceToggleProps extends AvatarDesignPieceProps {
  active: boolean;
  onPress: () => void;
  design: AvatarDesignData;
  pieceId: PieceId;
  variantId: PieceVariantId;
}

/**
 * A button that displays a piece variant with an optional active state
 */
export function PieceToggle({
  active,
  onPress,
  design,
  pieceId,
  variantId,
  ...props
}: PieceToggleProps) {
  return (
    <button
      className={cn(
        "border-4 rounded-xl aspect-square hover:bg-slate-100 active:bg-slate-200 transition-[border-color] h-full relative",
        active && "border-primary-500",
      )}
      onClick={onPress}
    >
      <AvatarDesignPiece
        design={design}
        pieceId={pieceId}
        variantId={variantId}
        visibility
        {...props}
      />
    </button>
  );
}
