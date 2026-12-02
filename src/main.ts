import "./style.css";
import { renderApp } from "./render";
import { applyTheme, initialTheme, themes } from "./themes";
import type { Theme } from "./themes";

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

renderApp($("#app")!);

/* ---------- Color themes ---------- */
function markActiveTheme(theme: Theme): void {
  $$("[data-theme-id]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.themeId === theme.id)));
}

function switchTheme(theme: Theme, x: number, y: number): void {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
  if (!doc.startViewTransition || reducedMotion) {
    applyTheme(theme);
    markActiveTheme(theme);
    return;
  }
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const transition = doc.startViewTransition(() => {
    applyTheme(theme);
    markActiveTheme(theme);
  });
  transition.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 700, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
    );
  });
}

const start = initialTheme();
applyTheme(start);
markActiveTheme(start);

const themeBtn = $<HTMLButtonElement>("#theme-btn")!;
const themeMenu = $("#theme-menu")!;
const setMenu = (open: boolean) => {
  themeMenu.dataset.open = String(open);
  themeBtn.setAttribute("aria-expanded", String(open));
};
themeBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  setMenu(themeMenu.dataset.open !== "true");
});
document.addEventListener("click", (e) => {
  if (!themeMenu.contains(e.target as Node)) setMenu(false);
});
document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));
$$<HTMLButtonElement>("[data-theme-id]").forEach((btn) =>
  btn.addEventListener("click", (e) => {
    const theme = themes.find((t) => t.id === btn.dataset.themeId);
    if (theme) switchTheme(theme, e.clientX, e.clientY);
    setMenu(false);
  }),
);

/* ---------- Count-up numbers ---------- */
function countUp(el: HTMLElement): void {
  const target = Number(el.dataset.count);
  const decimals = Number(el.dataset.decimals ?? 0);
  const fmt = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  if (reducedMotion) {
    el.textContent = fmt(target);
    return;
  }
  const duration = 1800;
  const t0 = performance.now();
  const tick = (now: number) => {
    const p = Math.min((now - t0) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 4);
    el.textContent = fmt(target * eased);
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ---------- Scroll reveal ---------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target as HTMLElement;
      el.classList.add("is-visible");
      $$("[data-count]", el).forEach(countUp);
      revealObserver.unobserve(el);
    }
  },
  { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
);
$$("[data-reveal]").forEach((el) => revealObserver.observe(el));

/* ---------- Active nav link ---------- */
const navLinks = $$<HTMLAnchorElement>("[data-nav]");
const sectionObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      navLinks.forEach((a) => (a.dataset.active = String(a.hash === `#${entry.target.id}`)));
    }
  },
  { rootMargin: "-45% 0px -50% 0px" },
);
$$("#skills, #experience, #projects").forEach((s) => sectionObserver.observe(s));

/* ---------- Scroll progress bar ---------- */
const progress = $("#progress")!;
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Spotlight that follows the cursor on cards ---------- */
$$(".spotlight").forEach((card) =>
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  }),
);

/* ---------- Image lightbox ---------- */
const viewer = $<HTMLDialogElement>("#viewer")!;
const viewerImg = $<HTMLImageElement>("img", viewer)!;
$$<HTMLButtonElement>(".zoom").forEach((btn) =>
  btn.addEventListener("click", () => {
    const img = $<HTMLImageElement>("img", btn)!;
    viewerImg.src = img.src;
    viewerImg.alt = img.alt;
    viewer.showModal();
  }),
);
$("button", viewer)!.addEventListener("click", () => viewer.close());
viewer.addEventListener("click", (e) => e.target === viewer && viewer.close());
