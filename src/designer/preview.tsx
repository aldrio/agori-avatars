import Color from "color";
import {
  TbArrowBackUp,
  TbArrowForwardUp,
  TbCamera,
  TbDice3,
} from "react-icons/tb";
import { TransitionGroup, CSSTransition } from "react-transition-group";

import {
  AvatarDesign,
  AvatarDesignData,
  AvatarStyle,
  Pieces,
  downloadAvatar,
} from "../avatars";
import { cn } from "../utils/cn";

import "./preview.css";

export interface PreviewProps {
  className?: string;
  design: AvatarDesignData;
  designGeneration: number;
  onRandomize: () => void;
  canRedo: boolean;
  canUndo: boolean;
  onUndo: () => void;
  onRedo: () => void;
}

/**
 * Preview the avatar with some controls
 */
export function Preview({
  className,
  design,
  designGeneration,
  onRandomize,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
}: PreviewProps) {
  // trigger download
  const camera = async () => {
    downloadAvatar(design);
  };

  const { color: backdropColor } =
    Pieces["backdropColor"].variants[design.backdropColor];

  const isDark = Color(backdropColor).isDark();

  return (
    <div
      className={cn(
        className,
        "transition-colors absolute top-0 left-0 bottom-0 right-0 overflow-hidden",
      )}
      style={{ backgroundColor: backdropColor }}
    >
      <TransitionGroup appear>
        <CSSTransition
          key={designGeneration}
          classNames="slide"
          timeout={10000}
          in
        >
          <div className="absolute top-0 left-0 bottom-0 right-0 translate-y-full">
            <AvatarDesign
              design={design}
              avatarStyle={AvatarStyle.Transparent}
            />
          </div>
        </CSSTransition>
      </TransitionGroup>
      <div className="absolute top-0 left-0 p-4 z-50">
        <OverlayButton
          onClick={onRandomize}
          className={isDark ? "bg-white" : "bg-black"}
        >
          <TbDice3
            className="w-6 h-6 md:w-8 md:h-8 transition-colors"
            color={isDark ? "white" : "black"}
          />
        </OverlayButton>
      </div>
      <div className="absolute bottom-0 left-0 p-4 flex flex-row gap-2 z-50">
        <OverlayButton
          onClick={onUndo}
          disabled={!canUndo}
          className={isDark ? "bg-white" : "bg-black"}
        >
          <TbArrowBackUp
            className="w-6 h-6 md:w-8 md:h-8 transition-colors"
            color={isDark ? "white" : "black"}
          />
        </OverlayButton>
        <OverlayButton
          onClick={onRedo}
          disabled={!canRedo}
          className={isDark ? "bg-white" : "bg-black"}
        >
          <TbArrowForwardUp
            className="w-6 h-6 md:w-8 md:h-8 transition-colors"
            color={isDark ? "white" : "black"}
          />
        </OverlayButton>
      </div>
      <div className="absolute bottom-0 right-0 p-4 z-50">
        <OverlayButton
          onClick={camera}
          className={isDark ? "bg-white" : "bg-black"}
        >
          <TbCamera
            className="w-6 h-6 md:w-8 md:h-8 transition-colors"
            color={isDark ? "white" : "black"}
          />
        </OverlayButton>
      </div>
    </div>
  );
}

interface OverlayButtonProps {
  className?: string;
  children: React.ReactNode;
  disabled?: boolean;
  onClick: () => void;
}

function OverlayButton({
  disabled,
  className,
  children,
  onClick,
}: OverlayButtonProps) {
  return (
    <button
      className={cn(
        "flex-1 p-2 font-semibold select-none rounded-md bg-white bg-opacity-10 aspect-square transition-colors",
        disabled
          ? "opacity-20 cursor-not-allowed"
          : "hover:bg-opacity-20 active:bg-opacity-30 cursor-pointer",
        className,
      )}
      onClick={disabled ? undefined : onClick}
    >
      {children}
    </button>
  );
}
