import { useEffect } from "react";

export default function Cursor() {
  useEffect(() => {
    const el = document.getElementById("cursor");
    if (!el) return;

    let mouseX = 0, mouseY = 0;
    let curX = 0, curY = 0;
    let raf;

    const move = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const loop = () => {
      curX += (mouseX - curX) * 0.18;
      curY += (mouseY - curY) * 0.18;
      el.style.left = curX + "px";
      el.style.top = curY + "px";
      raf = requestAnimationFrame(loop);
    };

    const hoverEls = () => document.querySelectorAll("a, button, [data-hover]");
    const addHover = () => { hoverEls().forEach(e => { e.addEventListener("mouseenter", () => el.classList.add("hovering")); e.addEventListener("mouseleave", () => el.classList.remove("hovering")); }); };

    window.addEventListener("mousemove", move);
    addHover();
    raf = requestAnimationFrame(loop);

    // re-apply hover listeners on DOM changes
    const obs = new MutationObserver(addHover);
    obs.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
      obs.disconnect();
    };
  }, []);

  return null;
}
