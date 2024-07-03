import { useCallback, useEffect, useRef, useState } from "react";
import {
  TbArrowDown,
  TbArrowLeft,
  TbArrowRight,
  TbArrowUp,
} from "react-icons/tb";

import { cn } from "../utils/cn";

export interface ScrollerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;

  horizontal?: boolean;
}

/**
 * A container that adds an indication that scrolling is possible
 * and a scroll button on mobile
 */
export function Scroller({
  children,
  className,
  horizontal,
  ...props
}: ScrollerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(true);

  const onUpdate = useCallback(() => {
    const element = containerRef.current;
    if (!element) {
      return;
    }

    const margin = 75;

    if (horizontal) {
      const noScroll = element.clientWidth === element.scrollWidth;
      setAtStart(noScroll || element.scrollLeft <= margin);
      setAtEnd(
        noScroll ||
          element.scrollLeft + element.clientWidth >=
            element.scrollWidth - margin,
      );
    } else {
      const noScroll = element.clientHeight === element.scrollHeight;
      setAtStart(noScroll || element.scrollTop <= margin);
      setAtEnd(
        noScroll ||
          element.scrollTop + element.clientHeight >=
            element.scrollHeight - margin,
      );
    }
  }, [horizontal]);

  const scrollTowardsStart = useCallback(() => {
    if (!containerRef.current) {
      return;
    }

    if (horizontal) {
      containerRef.current.scrollBy({
        left: -containerRef.current.clientWidth * 0.75,
        behavior: "smooth",
      });
    } else {
      containerRef.current.scrollBy({
        top: -containerRef.current.clientHeight * 0.75,
        behavior: "smooth",
      });
    }
  }, [horizontal]);

  const scrollTowardsEnd = useCallback(() => {
    if (!containerRef.current) {
      return;
    }

    if (horizontal) {
      containerRef.current.scrollBy({
        left: containerRef.current.clientWidth * 0.75,
        behavior: "smooth",
      });
    } else {
      containerRef.current.scrollBy({
        top: containerRef.current.clientHeight * 0.75,
        behavior: "smooth",
      });
    }
  }, [horizontal]);

  // call onUpdate on resize
  useEffect(() => {
    if (!containerRef.current) {
      return;
    }

    const resizeObserver = new ResizeObserver(onUpdate);
    resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
    };
  }, [onUpdate]);

  return (
    <div
      className={cn(
        "scrollbar-hide flex",
        horizontal ? "overflow-x-scroll" : "overflow-y-scroll",
        horizontal ? "flex-row" : "flex-col",
        className,
      )}
      ref={containerRef}
      onScroll={onUpdate}
      {...props}
    >
      <div
        className={cn(
          "sticky transition-opacity duration-500 z-10",
          horizontal ? "left-0" : "top-0",
          atStart && "opacity-0 pointer-events-none",
        )}
      >
        <button
          className={cn(
            "absolute to-white from-transparent flex justify-center items-center",
            horizontal
              ? "left-0 bg-gradient-to-l w-16 h-full"
              : "top-0 bg-gradient-to-t h-16 w-full",
          )}
          onClick={scrollTowardsStart}
        >
          <div className="rounded-full border-4 bg-white p-2 hover:bg-slate-100 active:bg-slate-200">
            {horizontal ? <TbArrowLeft /> : <TbArrowUp />}
          </div>
        </button>
      </div>

      {children}

      <div
        className={cn(
          "sticky transition-opacity duration-500 z-10",
          horizontal ? "right-0" : "bottom-0",
          atEnd && "opacity-0 pointer-events-none",
        )}
      >
        <button
          className={cn(
            "absolute from-white to-transparent flex justify-center items-center",
            horizontal
              ? "right-0 bg-gradient-to-l w-16 h-full"
              : "bottom-0 bg-gradient-to-t h-16 w-full",
          )}
          onClick={scrollTowardsEnd}
        >
          <div className="rounded-full border-4 bg-white p-2 hover:bg-slate-100 active:bg-slate-200">
            {horizontal ? <TbArrowRight /> : <TbArrowDown />}
          </div>
        </button>
      </div>
    </div>
  );
}
