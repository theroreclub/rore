export function onRouterTransitionStart(url: string) {
  const destination = new URL(url, window.location.href);
  if (destination.pathname === location.pathname && destination.search === location.search) return;
  const bar = document.querySelector("#navigation-progress > span");
  if (!bar) return;
  for (const animation of bar.getAnimations()) animation.cancel();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  bar.animate(reduced ? [{ opacity: 1 }, { opacity: 0 }] : [
    { transform: "scaleX(.04)", opacity: 1 },
    { transform: "scaleX(.88)", opacity: 1, offset: .75 },
    { transform: "scaleX(1)", opacity: 0 },
  ], { duration: reduced ? 180 : 650, easing: "ease-out" });
}
