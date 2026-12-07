import { useEffect, useRef } from "react";

/**
 * Provides smooth inertial page scrolling on mouse-wheel input while leaving
 * native trackpad gestures, keyboard navigation, anchor jumps, and scrollable
 * dialogs/drawers untouched.
 */
export function useSmoothScroll(pathname: string) {
  const rafIdRef = useRef<number | null>(null);
  const currentYRef = useRef(0);
  const targetYRef = useRef(0);
  const lastTimeRef = useRef(0);
  const isTickingRef = useRef(false);

  useEffect(() => {
    // Cancel any leftover wheel inertia when navigating between routes.
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    const y = window.scrollY;
    currentYRef.current = y;
    targetYRef.current = y;
  }, [pathname]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const cancelAnimation = () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      const y = window.scrollY;
      currentYRef.current = y;
      targetYRef.current = y;
    };

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const hasScrollableAncestor = (target: EventTarget | null, deltaY: number): boolean => {
      let node = target instanceof HTMLElement ? target : null;
      while (node && node !== document.documentElement && node !== document.body) {
        if (
          node.getAttribute("role") === "dialog" ||
          node.getAttribute("aria-modal") === "true" ||
          node.hasAttribute("data-native-scroll")
        ) {
          return true;
        }
        const style = window.getComputedStyle(node);
        const overflowY = style.overflowY;
        if (
          (overflowY === "auto" || overflowY === "scroll") &&
          node.scrollHeight > node.clientHeight + 1
        ) {
          const atTop = node.scrollTop <= 0 && deltaY < 0;
          const atBottom =
            node.scrollTop + node.clientHeight >= node.scrollHeight - 1 && deltaY > 0;
          if (!atTop && !atBottom) {
            return true;
          }
        }
        node = node.parentElement;
      }
      return false;
    };

    const step = (now: number) => {
      const dt = lastTimeRef.current ? Math.min((now - lastTimeRef.current) / 1000, 0.05) : 1 / 60;
      lastTimeRef.current = now;

      const maxScroll = getMaxScroll();
      if (targetYRef.current > maxScroll) {
        targetYRef.current = maxScroll;
      }

      const diff = targetYRef.current - currentYRef.current;
      if (Math.abs(diff) <= 0.45) {
        isTickingRef.current = true;
        window.scrollTo({ top: targetYRef.current, behavior: "instant" as ScrollBehavior });
        isTickingRef.current = false;
        currentYRef.current = targetYRef.current;
        rafIdRef.current = null;
        lastTimeRef.current = 0;
        return;
      }

      // Frame-rate independent exponential smoothing
      const factor = 1 - Math.exp(-10.5 * dt);
      currentYRef.current += diff * factor;

      isTickingRef.current = true;
      window.scrollTo({ top: currentYRef.current, behavior: "instant" as ScrollBehavior });
      isTickingRef.current = false;

      rafIdRef.current = requestAnimationFrame(step);
    };

    const onWheel = (e: WheelEvent) => {
      if (motionQuery.matches) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      const bodyOverflow = window.getComputedStyle(document.body).overflow;
      const htmlOverflow = window.getComputedStyle(document.documentElement).overflow;
      if (bodyOverflow === "hidden" || htmlOverflow === "hidden") return;

      let deltaY = e.deltaY;
      if (e.deltaMode === 1) deltaY *= 16;
      else if (e.deltaMode === 2) deltaY *= window.innerHeight;

      if (deltaY === 0) return;
      if (hasScrollableAncestor(e.target, deltaY)) return;

      e.preventDefault();

      if (rafIdRef.current === null) {
        const y = window.scrollY;
        currentYRef.current = y;
        targetYRef.current = y;
        lastTimeRef.current = 0;
      }

      const maxScroll = getMaxScroll();
      targetYRef.current = Math.max(0, Math.min(maxScroll, targetYRef.current + deltaY));

      if (rafIdRef.current === null) {
        rafIdRef.current = requestAnimationFrame(step);
      }
    };

    const onScroll = () => {
      if (!isTickingRef.current && rafIdRef.current === null) {
        const y = window.scrollY;
        currentYRef.current = y;
        targetYRef.current = y;
      }
    };

    const onInterrupt = (e: Event) => {
      if (e instanceof KeyboardEvent) {
        const scrollKeys = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "];
        if (!scrollKeys.includes(e.key)) return;
      }
      cancelAnimation();
    };

    const onPointerDown = (e: PointerEvent) => {
      // Cancel wheel inertia if user grabs the scrollbar or clicks a link/button
      const target = e.target instanceof Element ? e.target : null;
      if (e.clientX >= document.documentElement.clientWidth || target?.closest("a, button")) {
        cancelAnimation();
      }
    };

    currentYRef.current = window.scrollY;
    targetYRef.current = window.scrollY;

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onInterrupt, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("hashchange", cancelAnimation, { passive: true });

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onInterrupt);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("hashchange", cancelAnimation);
    };
  }, []);
}
