import React, { useCallback, useEffect, useRef, useState } from "react";

import { cn } from "../utils/cn";

export interface PagerProps {
  className?: string;

  pages: {
    key: string;
    iconSrc: string;
    page: React.ReactNode;
  }[];
}

/**
 * A horizontally scrollable/swipeable pager with navigation buttons
 */
export function Pager({ className, pages }: PagerProps) {
  const [currentPage, onCurrentPageChange] = useState(0);
  const totalPages = pages.length;

  const userScrolling = useRef(false);
  const animationFrameHandle = useRef<number | null>(null);

  const pagesContainerRef = useRef<HTMLDivElement | null>(null);
  const navigationButtonsContainerRef = useRef<HTMLDivElement | null>(null);
  const navigationIndicatorRef = useRef<HTMLDivElement | null>(null);

  // ensure scroll restoration doesn't interfere with the pager
  useEffect(() => {
    if (!pagesContainerRef.current) {
      return;
    }

    pagesContainerRef.current.scrollLeft = 0;
  }, []);

  useEffect(() => {
    if (!pagesContainerRef.current) {
      return;
    }

    const pageElement = pagesContainerRef.current.querySelector(
      `[data-page="${currentPage}"]`,
    );
    const navigationButtonElement =
      navigationButtonsContainerRef.current?.querySelector(
        `[data-page-button="${currentPage}"]`,
      );
    if (!pageElement || !navigationButtonElement) {
      return;
    }

    // ensure the navigation button is visible
    // NOTE: for some reason smooth scrolling doesn't work here on chrome
    navigationButtonElement.scrollIntoView();

    // only scroll the page if the user isn't currently scrolling
    if (userScrolling.current) {
      return;
    }
    pageElement.scrollIntoView({ behavior: "smooth" });
  }, [currentPage]);

  // update the navigation indicator position
  const repaintNavigationIndicator = useCallback(() => {
    if (
      !navigationIndicatorRef.current ||
      !pagesContainerRef.current ||
      !navigationButtonsContainerRef.current
    ) {
      return;
    }
    const buttons =
      navigationButtonsContainerRef.current.querySelectorAll(
        "[data-page-button]",
      );
    if (!buttons) {
      return;
    }

    const firstButton = buttons[0] as HTMLElement;
    const lastButton = buttons[buttons.length - 1] as HTMLElement;

    if (!firstButton || !lastButton || !navigationIndicatorRef.current) {
      return;
    }

    // indicator should be over the top of the current page's button, and smoothly move between them
    // the page number, including if we're scrolled partially through pages

    // get the scroll
    const scrollLeft = pagesContainerRef.current.scrollLeft;
    const pageWidth = pagesContainerRef.current.scrollWidth / totalPages;
    const page = scrollLeft / pageWidth;

    // NOTE: why are we setting the style here instead of using a react state?
    // because this is function will run very frequently, so we'll avoid re-rendering the entire
    // component by handling this small piece of state manually

    const navigationStep =
      (lastButton.offsetLeft - firstButton.offsetLeft) / (totalPages - 1);
    navigationIndicatorRef.current.style.transform = `translateX(${
      navigationStep * page + firstButton.offsetLeft
    }px)`;

    // match the indicator width to the button width
    navigationIndicatorRef.current.style.width = `${
      firstButton.getBoundingClientRect().width
    }px`;
  }, [totalPages]);

  const handleScroll = useCallback(
    (event: React.UIEvent<HTMLDivElement>) => {
      event.preventDefault();
      if (!pagesContainerRef.current) {
        return;
      }

      if (animationFrameHandle.current) {
        cancelAnimationFrame(animationFrameHandle.current);
      }
      animationFrameHandle.current = requestAnimationFrame(
        repaintNavigationIndicator,
      );

      if (!userScrolling.current) {
        return;
      }

      const scrollLeft = pagesContainerRef.current.scrollLeft;
      const pageWidth = pagesContainerRef.current.scrollWidth / totalPages;
      const newPage = Math.round(scrollLeft / pageWidth);
      onCurrentPageChange(newPage);
    },
    [totalPages, repaintNavigationIndicator],
  );

  // update the navigation indicator on resize and initial mount
  useEffect(() => {
    setTimeout(() => {
      repaintNavigationIndicator();
    }, 1);

    window.addEventListener("resize", repaintNavigationIndicator);
    return () =>
      window.removeEventListener("resize", repaintNavigationIndicator);
  }, [repaintNavigationIndicator]);

  // we want to eagerly render all pages, but it's a bit too much all at once
  // so we'll incrementally eagerly render them in instead.
  const [incrementalRenderIndex, setIncrementalRenderIndex] = useState(0);
  useEffect(() => {
    if (incrementalRenderIndex >= totalPages) {
      return;
    }

    const intervalHandle = setInterval(() => {
      setIncrementalRenderIndex((prev) => prev + 1);
    }, 100);

    return () => clearInterval(intervalHandle);
  }, [incrementalRenderIndex, totalPages]);

  return (
    <div className={cn("w-full h-full flex flex-col", className)}>
      {/* Pages */}
      <div
        ref={pagesContainerRef}
        onScroll={handleScroll}
        onWheel={() => (userScrolling.current = true)}
        onTouchStart={() => (userScrolling.current = true)}
        onClick={() => (userScrolling.current = true)}
        className="grow flex flex-row overflow-x-scroll snap-mandatory snap-x relative scrollbar-hide"
      >
        {pages.map(({ key, page }, index) => (
          <div
            key={key}
            data-page={index}
            className="snap-always snap-center w-full h-full flex-shrink-0"
          >
            {(index === currentPage || incrementalRenderIndex > index) && (
              <PageContents isVisible={index === currentPage}>
                {page}
              </PageContents>
            )}
          </div>
        ))}
      </div>
      {/* Navigation */}
      <div
        ref={navigationButtonsContainerRef}
        className="relative shrink-0 border-t-2 flex flex-row px-4 overflow-x-auto overflow-y-hidden"
      >
        {pages.map(({ key, iconSrc }, index) => (
          <button
            key={key}
            data-page-button={index}
            onClick={() => {
              userScrolling.current = false;
              onCurrentPageChange(index);
            }}
            className={cn(
              "p-1 sm:p-2 pt-4 sm:pt-4 hover:bg-slate-100 active:bg-slate-200 min-h-12 h-full min-w-12 aspect-square",
              index === currentPage && "bg-slate-100",
            )}
          >
            <img
              src={iconSrc}
              className="w-full h-full object-contain"
              style={{
                filter:
                  index === currentPage
                    ? "hue-rotate(-37deg) grayscale(0%) brightness(100%)"
                    : "hue-rotate(-37deg) grayscale(100%) brightness(200%)",
                transition: "filter 0.2s",
              }}
            />
          </button>
        ))}
        <div
          ref={navigationIndicatorRef}
          className="absolute top-0 left-0 h-2 bg-primary-500 overflow-hidden pointer-events-none"
        />
      </div>
    </div>
  );
}

interface PageContentsProps {
  isVisible: boolean;
  children: React.ReactNode;
}

/**
 * A wrapper for page contents that only rerenders if the isVisible prop is true
 *
 * This helps with performance while still allowing other pages to be eagerly rendered
 * but in an inactive state while changes are made on the active page.
 */
const PageContents = React.memo<PageContentsProps>(
  ({ children }) => children,
  (prev, { isVisible, children }) => {
    if (isVisible) {
      return Object.is(prev.children, children);
    }

    return true;
  },
);
