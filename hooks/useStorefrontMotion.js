import { useEffect } from "react";
import { useReducedMotion, useScroll } from "motion/react";

export default function useStorefrontMotion(category, query) {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    const grid = document.querySelector("#Shop .grid");
    if (!grid) return;
    const cards = Array.from(grid.children);
    let frame = 0,
      active = null,
      hovered = null;
    function update() {
      frame = 0;
      let next = grid.querySelector("article:focus-within") || hovered;
      if (!next) {
        const first = cards[0].getBoundingClientRect();
        const columns =
          getComputedStyle(grid).gridTemplateColumns.split(" ").length;
        const rowHeight =
          first.height + parseFloat(getComputedStyle(grid).rowGap);
        const progress = (innerHeight * 0.55 - first.top) / rowHeight;
        if (
          grid.getBoundingClientRect().bottom > 0 &&
          first.top < innerHeight
        ) {
          const index = Math.max(
            0,
            Math.min(cards.length - 1, Math.floor(progress * columns)),
          );
          next = cards[index];
        }
      }
      if (next === active) return;
      active?.removeAttribute("data-spotlight");
      next?.setAttribute("data-spotlight", "");
      active = next;
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function pointer(event) {
      hovered =
        event.pointerType === "touch" || event.type === "pointerleave"
          ? null
          : event.target.closest("article");
      schedule();
    }
    const resize = new ResizeObserver(schedule);
    resize.observe(grid);
    window.addEventListener("scroll", schedule, { passive: true });
    grid.addEventListener("pointermove", pointer);
    grid.addEventListener("pointerleave", pointer);
    grid.addEventListener("focusin", schedule);
    grid.addEventListener("focusout", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      grid.removeEventListener("pointermove", pointer);
      grid.removeEventListener("pointerleave", pointer);
      grid.removeEventListener("focusin", schedule);
      grid.removeEventListener("focusout", schedule);
      active?.removeAttribute("data-spotlight");
    };
  }, [category, query]);
  return { reduceMotion, scrollYProgress };
}
