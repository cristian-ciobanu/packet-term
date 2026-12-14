/** Pure helpers mapping input events to font zoom actions. */

export type ZoomAction = "in" | "out" | "reset";

/** Ctrl + (= or +) zooms in, Ctrl + - zooms out, Ctrl + 0 resets. Shift is ignored. */
export function zoomActionForKey(e: { key: string; ctrlKey: boolean }): ZoomAction | null {
  if (!e.ctrlKey) return null;
  if (e.key === "=" || e.key === "+") return "in";
  if (e.key === "-") return "out";
  if (e.key === "0") return "reset";
  return null;
}

/** Wheel up (negative deltaY) zooms in; down zooms out. */
export function zoomDeltaForWheel(deltaY: number): number {
  if (deltaY < 0) return 1;
  if (deltaY > 0) return -1;
  return 0;
}
