import { useEffect, useRef } from "react";
import { animate } from "motion/react";

export default function useDialog(modal, reduceMotion) {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    if (!modal) {
      element.close();
      return;
    }
    element.showModal();
    if (reduceMotion) return;
    const entrance = animate(
      element,
      modal === "cart"
        ? { x: [32, 0], opacity: [0.8, 1] }
        : { y: [10, 0], opacity: [0.8, 1] },
      { duration: 0.2, ease: "easeOut" },
    );
    return () => entrance.stop();
  }, [modal, reduceMotion]);
  return dialog;
}
