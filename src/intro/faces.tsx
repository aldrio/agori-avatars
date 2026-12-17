import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

import styles from "./faces.module.css";
import spriteSheetUrl from "./sprite-sheet.webp";
import spriteSheetPhoneUrl from "./sprite-sheet-phone.webp";

interface Face {
  spriteIndex: number;
  offsetX: number;
  offsetY: number;
  isEvenColumn: boolean;
  el: HTMLDivElement;
  isHidden: boolean;
  lastHidden: number;
  /** how long after the sprite sheet loads to pop in, in ms */
  popInDelay: number;
  /** whether the avatar or its placeholder circle has been shown yet */
  isRevealed: boolean;
}

export interface FacesHandle {
  exit: () => void;
}

export interface FacesProps {
  ref: React.Ref<FacesHandle>;
}

/**
 * A bunch of avatar faces that move around the screen
 */
export const Faces = forwardRef((_props: FacesProps, ref) => {
  const outerContainerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isExitingRef = useRef(false);
  const facesRef = useRef<Face[]>([]);
  const spriteSheetRequestedAtRef = useRef(0);
  const spriteSheetLoadedAtRef = useRef<number | null>(null);

  // how long to wait for the sprite sheet before showing placeholder circles
  const placeholderDelay = 750;
  // once the circles show, keep them this long so that they don't just flash
  const placeholderMinDuration = 500;

  // sprite sheet
  const spriteSheetSpriteSize = 50;
  const spriteSheetRows = 20;
  const spriteSheetColumns = 20;

  // grid
  const gridCellSize = 50;
  const [{ gridRows, gridColumns }, setGrid] = useState({
    gridRows: 0,
    gridColumns: 0,
  });

  // load the sprite sheet, so that the avatars can pop in once it's ready
  useEffect(() => {
    // Phones only show about 100 avatars, so load just the first 5 rows of the
    // sheet. The background repeats, so the other rows reuse the same avatars.
    const url = window.matchMedia("(max-width: 640px)").matches
      ? spriteSheetPhoneUrl
      : spriteSheetUrl;

    const image = new Image();
    image.onload = () => {
      containerRef.current?.style.setProperty("--sprite-sheet", `url(${url})`);
      spriteSheetLoadedAtRef.current = Date.now();
    };
    image.src = url;
    spriteSheetRequestedAtRef.current = Date.now();

    return () => {
      image.onload = null;
    };
  }, []);

  // measure the container size
  useEffect(() => {
    const outerContainer = outerContainerRef.current;
    if (!outerContainer) {
      return;
    }

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) {
        return;
      }

      if (isExitingRef.current) {
        return;
      }

      const { width, height } = entry.contentRect;

      let gridRows = Math.ceil(height / gridCellSize) + 2;
      let gridColumns = Math.ceil(width / gridCellSize) + 1;

      // round up the nearest 5 so that we don't constantly resize
      gridColumns = Math.ceil(gridColumns / 5) * 5;
      gridRows = Math.ceil(gridRows / 5) * 5;

      setGrid({
        gridRows,
        gridColumns,
      });
    });

    resizeObserver.observe(outerContainer);
    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      exit: () => {
        isExitingRef.current = true;
        const now = Date.now();
        facesRef.current.forEach((face) => {
          setTimeout(() => {
            face.isHidden = true;
            face.lastHidden = now;
          }, Math.random() * 300);
        });
      },
    }),
    [],
  );

  // handle the animation
  useEffect(() => {
    let running = true;
    const container = containerRef.current;
    if (!container) {
      return;
    }

    if (gridColumns === 0 || gridRows === 0) {
      return;
    }

    let currentSpriteIndexOffset = Math.floor(
      Math.random() * spriteSheetColumns * spriteSheetRows,
    );

    const render = (face: Face) => {
      // position on the screen
      face.el.style.left = `${face.offsetX}px`;
      face.el.style.top = `${face.offsetY - (face.isEvenColumn ? 0 : gridCellSize / 2)}px`;

      // sprite sheet position
      const spriteX =
        (face.spriteIndex % spriteSheetColumns) * spriteSheetSpriteSize;
      const spriteY =
        Math.floor(face.spriteIndex / spriteSheetColumns) *
        spriteSheetSpriteSize;
      face.el.style.backgroundPosition = `${-spriteX}px ${-spriteY}px`;

      // swap the placeholder circle for the avatar
      const now = Date.now();
      const loadedAt = spriteSheetLoadedAtRef.current;
      const placeholdersAt =
        spriteSheetRequestedAtRef.current + placeholderDelay;
      const isSlow = (loadedAt ?? now) >= placeholdersAt;

      let isLoaded = false;
      if (loadedAt !== null) {
        const popInAt = isSlow
          ? Math.max(loadedAt, placeholdersAt + placeholderMinDuration)
          : loadedAt;
        isLoaded = now >= popInAt + face.popInDelay;
      }
      face.el.classList.toggle(styles.loaded, isLoaded);

      // show nothing at first, so that quick loads skip the placeholders
      if (!face.isRevealed) {
        if (isExitingRef.current || !(isLoaded || isSlow)) {
          return;
        }
        face.isRevealed = true;
      }

      // hide or show
      if (face.isHidden) {
        face.el.style.animationName = styles.hide;
      } else {
        face.el.style.animationName = isLoaded
          ? styles.show
          : styles.showPlaceholder;
      }
    };

    facesRef.current = Array.from({ length: gridColumns * gridRows }).map(
      (_, i) => {
        // the position on the grid, in terms of how offset it is from
        // the moving container
        const offsetX = (i % gridColumns) * gridCellSize;
        const offsetY = Math.floor(i / gridColumns) * gridCellSize;

        const el = document.createElement("div");
        container.appendChild(el);
        el.classList.add(styles.face);

        return {
          spriteIndex:
            currentSpriteIndexOffset++ % (spriteSheetRows * spriteSheetColumns),
          offsetX,
          offsetY,
          isEvenColumn: Math.floor(i % gridColumns) % 2 === 0,
          el,
          isHidden: Math.random() < 0.1,
          lastHidden: Date.now() - Math.random() * 10000,
          popInDelay: Math.random() * 500,
          isRevealed: false,
        };
      },
    );

    let lastTick = Date.now();

    let containerX = 0;
    let containerY = 0;
    const tick = () => {
      if (!running) {
        return;
      }

      const now = Date.now();
      const delta = Math.min((now - lastTick) / 1000, 1);

      // move the container
      containerX += 25 * delta;
      containerY += 25 * delta;

      // update the faces
      facesRef.current.forEach((face) => {
        if (face.offsetX + containerX > gridCellSize * (gridColumns - 1)) {
          face.offsetX -= gridCellSize * gridColumns;
          face.isEvenColumn = !face.isEvenColumn;
        }

        if (face.offsetY + containerY > gridCellSize * (gridRows - 1)) {
          face.offsetY -= gridCellSize * gridRows;
        }

        if (!face.isHidden && now - face.lastHidden > 1000) {
          if (Math.random() < 0.0001) {
            face.lastHidden = now;
            face.isHidden = true;
          }
        }

        if (
          face.isHidden &&
          now - face.lastHidden > 10000 &&
          !isExitingRef.current
        ) {
          face.lastHidden = now;
          face.isHidden = false;

          // pick a new sprite
          face.spriteIndex =
            currentSpriteIndexOffset++ % (spriteSheetRows * spriteSheetColumns);
        }
      });

      container.style.translate = `${containerX.toFixed(2)}px ${containerY.toFixed(2)}px`;
      facesRef.current.forEach(render);

      requestAnimationFrame(tick);
      lastTick = now;
    };

    requestAnimationFrame(tick);

    return () => {
      running = false;
      facesRef.current.forEach((face) => {
        container.removeChild(face.el);
      });
      facesRef.current = [];
    };
  }, [gridColumns, gridRows]);

  return (
    <div ref={outerContainerRef} className="h-full w-full overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-primary-500 root-transition" />
      <div ref={containerRef} className="relative" />
    </div>
  );
});
