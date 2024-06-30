import { useEffect, useRef } from "react";

import styles from "./faces.module.css";

export interface FacesProps {}

/**
 * A bunch of avatar faces that move around the screen
 */
export function Faces() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let running = true;
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const maxDim = Math.max(window.innerWidth, window.innerHeight);

    const gridCellSize = 50;

    const gridColumns = Math.ceil(maxDim / gridCellSize);
    const gridRows = gridColumns;

    const spriteSheetSpriteSize = 100;
    const spriteSheetRows = 20;
    const spriteSheetColumns = 20;

    let currentSpriteIndexOffset = Math.floor(
      Math.random() * spriteSheetColumns * spriteSheetRows,
    );

    const render = (face: (typeof faces)[number]) => {
      // position on the screen
      face.el.style.left = `${face.offsetX}px`;
      face.el.style.top = `${face.offsetY - (face.isEvenColumn ? 0 : gridCellSize / 2)}px`;

      // sprite sheet position
      const spriteX = face.spriteIndex % spriteSheetColumns;
      const spriteY = Math.floor(face.spriteIndex / spriteSheetColumns);
      face.el.style.backgroundPosition = `${spriteX * spriteSheetSpriteSize}px ${
        spriteY * spriteSheetSpriteSize
      }px`;

      // hide or show
      face.el.style.animationName = face.isHidden ? styles.hide : styles.show;
    };

    const faces = Array.from({ length: gridColumns * gridRows }).map((_, i) => {
      // the position on the grid, in terms of how offset it is from
      // the moving container
      const offsetX = Math.floor(i / gridColumns) * gridCellSize;
      const offsetY = (i % gridRows) * gridCellSize;

      const el = document.createElement("div");
      container.appendChild(el);
      el.classList.add(styles.face);

      return {
        spriteIndex:
          currentSpriteIndexOffset++ % (spriteSheetRows * spriteSheetColumns),
        offsetX,
        offsetY,
        isEvenColumn: Math.floor(i / gridColumns) % 2 === 0,
        el,
        isHidden: Math.random() < 0.1,
        lastHidden: Date.now() - Math.random() * 10000,
      };
    });

    let lastTick = Date.now();
    const tick = () => {
      if (!running) {
        return;
      }

      const now = Date.now();
      const delta = Math.min((now - lastTick) / 1000, 1);

      // move the container
      const boundingRect = container.getBoundingClientRect();
      const parentBoundingRect =
        container.offsetParent!.getBoundingClientRect();
      const containerX =
        boundingRect.left - parentBoundingRect.left + 25 * delta;
      const containerY = boundingRect.top - parentBoundingRect.top + 25 * delta;
      container.style.top = containerY + "px";
      container.style.left = containerX + "px";

      faces.forEach((face) => {
        if (face.offsetX + containerX > gridCellSize * (gridColumns - 1)) {
          face.offsetX -= gridCellSize * gridColumns;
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

        if (face.isHidden && now - face.lastHidden > 10000) {
          face.lastHidden = now;
          face.isHidden = false;

          // pick a new sprite
          face.spriteIndex =
            currentSpriteIndexOffset++ % (spriteSheetRows * spriteSheetColumns);
        }
      });

      faces.forEach(render);

      requestAnimationFrame(tick);
      lastTick = now;
    };

    requestAnimationFrame(tick);

    return () => {
      running = false;
      faces.forEach((face) => {
        container.removeChild(face.el);
      });
    };
  }, []);

  return (
    <div className="h-full w-full overflow-hidden">
      <div ref={containerRef} className="relative" />
    </div>
  );
}
