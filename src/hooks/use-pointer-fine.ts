import { useEffect, useState } from "react";

/**
 * Returns true only on devices with a precise (mouse) pointer.
 * Used to gate the custom cursor and magnetic effects so touch
 * devices keep native behavior.
 */
export function usePointerFine(): boolean {
  const [fine, setFine] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return fine;
}
