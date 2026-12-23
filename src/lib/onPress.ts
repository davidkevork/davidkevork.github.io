/* ==================== onPress ====================
   Makes a drawn shape work like a button: click, Enter and Space
   (Space's default scroll is prevented). Ported from the source. */

export function onPress(element: HTMLElement | SVGElement, action: () => void): () => void {
  const click = () => action();
  const key = (event: Event) => {
    const keystroke = event as KeyboardEvent;
    if (keystroke.key !== "Enter" && keystroke.key !== " ") return;
    keystroke.preventDefault();
    action();
  };
  element.addEventListener("click", click);
  element.addEventListener("keydown", key);
  return () => {
    element.removeEventListener("click", click);
    element.removeEventListener("keydown", key);
  };
}
