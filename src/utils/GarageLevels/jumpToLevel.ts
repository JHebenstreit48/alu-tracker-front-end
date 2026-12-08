export function jumpToLevel(levelKey: number): void {
  const el = document.getElementById(`garage-level-${levelKey}`);
  if (!el) return;

  const root = (document.scrollingElement || document.documentElement) as HTMLElement;
  const prev = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  el.scrollIntoView({ block: "start" });
  root.style.scrollBehavior = prev;
}