import { education, experience, profile, projects, skills, stats } from "./data";
import type { Project, TimelineItem } from "./data";
import { themes } from "./themes";

const esc = (s: string): string =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const ext = 'target="_blank" rel="noopener"';

const sectionTitle = (eyebrow: string, title: string): string => `
  <div class="mb-10" data-reveal>
    <p class="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">${esc(eyebrow)}</p>
    <h2 class="font-serif text-3xl sm:text-4xl tracking-tight">${esc(title)}</h2>
  </div>`;

function header(): string {
  const links = [
    ["Skills", "#skills"],
    ["Experience", "#experience"],
    ["Projects", "#projects"],
  ]
    .map(
      ([label, href]) =>
        `<a href="${href}" data-nav class="relative rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:text-ink data-[active=true]:text-on-accent data-[active=true]:bg-accent">${label}</a>`,
    )
    .join("");

  const swatches = themes
    .map(
      (t) => `
      <button data-theme-id="${t.id}" class="group flex items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition hover:bg-bg aria-pressed:bg-bg aria-pressed:ring-1 aria-pressed:ring-line" aria-pressed="false">
        <span class="flex -space-x-1.5">
          ${[t.colors.bg, t.colors.accent, t.colors.accent2, t.colors.accent3]
            .map((c) => `<span class="size-5 rounded-full ring-2 ring-surface transition-transform group-hover:scale-110" style="background:${c}"></span>`)
            .join("")}
        </span>
        <span class="flex-1">${t.name}</span>
        <span class="text-[10px] uppercase tracking-wider text-muted">${t.dark ? "dark" : "light"}</span>
      </button>`,
    )
    .join("");

  return `
  <div id="progress" class="gradient-bg fixed inset-x-0 top-0 z-50 h-[3px] origin-left scale-x-0"></div>
  <header class="sticky top-0 z-40 border-b border-line/70 bg-bg/75 backdrop-blur-xl transition-colors">
    <nav class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
      <a href="#home" class="group flex items-center gap-2.5 font-semibold">
        <span class="gradient-bg animate-gradient grid size-9 place-items-center rounded-xl bg-[length:200%_200%] text-sm text-on-accent shadow-lg shadow-accent/25 transition-transform group-hover:rotate-6">NZ</span>
        <span class="hidden sm:inline">${esc(profile.name)}</span>
      </a>
      <div class="flex min-w-0 items-center gap-1">
        <div class="flex min-w-0 items-center gap-1 overflow-x-auto [scrollbar-width:none]">
          ${links}
          <a href="${profile.github}" ${ext} class="hidden rounded-full px-3 py-1.5 text-sm text-muted hover:text-ink sm:inline">GitHub ↗</a>
        </div>
        <div class="relative ml-1 shrink-0">
          <button id="theme-btn" aria-haspopup="true" aria-expanded="false" aria-label="Change color theme"
            class="flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-sm shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <span class="gradient-bg size-4 rounded-full animate-spin-slow"></span>
            <span class="hidden md:inline">Colors</span>
          </button>
          <div id="theme-menu" role="menu"
            class="invisible absolute right-0 top-12 w-60 origin-top-right scale-95 rounded-2xl border border-line bg-surface p-2 opacity-0 shadow-2xl transition-all duration-200 data-[open=true]:visible data-[open=true]:scale-100 data-[open=true]:opacity-100">
            <p class="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-widest text-muted">Color combinations</p>
            ${swatches}
          </div>
        </div>
      </div>
    </nav>
  </header>`;
}

function hero(): string {
  const [first, ...rest] = profile.name.split(" ");
  let i = 0;
  const letters = (word: string, cls = "") =>
    [...word]
      .map((ch) => `<span class="inline-block animate-letter ${cls}" style="animation-delay:${150 + i++ * 45}ms">${esc(ch)}</span>`)
      .join("");

  return `
  <section class="relative overflow-hidden">
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 -z-10">
      <div class="absolute -left-24 top-10 size-80 rounded-full bg-accent/25 blur-3xl animate-blob"></div>
      <div class="absolute right-0 top-32 size-96 rounded-full bg-accent-2/25 blur-3xl animate-blob [animation-delay:-6s]"></div>
      <div class="absolute bottom-0 left-1/3 size-72 rounded-full bg-accent-3/20 blur-3xl animate-blob [animation-delay:-12s]"></div>
      <div class="absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] opacity-70"></div>
    </div>

    <div class="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-16 sm:px-8 md:grid-cols-[1fr_auto] md:pt-24">
      <div>
        <p class="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 text-xs font-medium text-muted backdrop-blur" data-reveal>
          <span class="relative flex size-2"><span class="absolute inline-flex size-full animate-ping rounded-full bg-accent-2 opacity-75"></span><span class="relative size-2 rounded-full bg-accent-2"></span></span>
          ${esc(profile.role)}
        </p>
        <h1 class="mb-6 font-serif text-5xl leading-[1.05] tracking-tight sm:text-7xl">
          ${letters(first)}<br class="sm:hidden"/> <span class="inline-block animate-letter" style="animation-delay:${150 + i * 45}ms"><span class="gradient-text animate-gradient">${esc(rest.join(" "))}</span></span>
        </h1>
        <p class="mb-8 max-w-2xl text-lg leading-relaxed text-muted" data-reveal style="--delay:500ms">${esc(profile.intro)}</p>
        <div class="flex flex-wrap gap-3" data-reveal style="--delay:650ms">
          <a href="#projects" class="gradient-bg animate-gradient group inline-flex items-center gap-2 rounded-full bg-[length:200%_200%] px-6 py-3 text-sm font-semibold text-on-accent shadow-lg shadow-accent/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/40">
            My projects <span class="transition-transform group-hover:translate-y-0.5">↓</span>
          </a>
          <a href="${profile.linkedin}" ${ext} class="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-accent hover:text-accent">LinkedIn ↗</a>
          <a href="mailto:${profile.email}" class="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-accent hover:text-accent">Email</a>
        </div>
      </div>

      <div class="relative mx-auto animate-float" data-reveal="zoom" style="--delay:300ms">
        <div class="absolute -inset-1.5 overflow-hidden rounded-[2rem] shadow-2xl shadow-accent/30"><div class="absolute -inset-1/2 bg-[conic-gradient(var(--accent),var(--accent-2),var(--accent-3),var(--accent))] animate-spin-slow"></div></div>
        <img src="${profile.portrait}" alt="${esc(profile.name)}" class="relative h-72 w-56 rounded-[1.75rem] border-4 border-bg object-cover sm:h-80 sm:w-64" />
      </div>
    </div>

    <div class="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line px-0 sm:mx-8 md:grid-cols-4 xl:mx-auto mx-5" data-reveal>
      ${stats
        .map(
          (s, n) => `
        <div class="bg-surface p-6 text-center transition-colors hover:bg-bg" style="--delay:${n * 100}ms">
          <p class="font-serif text-3xl text-accent sm:text-4xl"><span data-count="${s.value}" data-decimals="${s.decimals ?? 0}">0</span>${esc(s.suffix ?? "")}</p>
          <p class="mt-1 text-xs text-muted sm:text-sm">${esc(s.label)}</p>
        </div>`,
        )
        .join("")}
    </div>
  </section>`;
}

function skillsSection(): string {
  return `
  <section id="skills" class="mx-auto max-w-6xl px-5 pt-24 sm:px-8">
    ${sectionTitle("What I work with", "Technical skills")}
    <div class="grid gap-5 md:grid-cols-3">
      ${skills
        .map(
          (g, n) => `
        <div class="spotlight group rounded-3xl border border-line bg-surface p-6 transition duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10" data-reveal style="--delay:${n * 120}ms">
          <div class="gradient-bg mb-5 grid size-11 place-items-center rounded-2xl text-lg text-on-accent transition-transform duration-500 group-hover:rotate-[360deg]">${g.icon}</div>
          <h3 class="mb-4 font-semibold">${esc(g.title)}</h3>
          <ul class="flex flex-wrap gap-2">
            ${g.items
              .map(
                (s) =>
                  `<li class="cursor-default rounded-full border border-line bg-bg px-3 py-1 text-xs text-muted transition hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-on-accent">${esc(s)}</li>`,
              )
              .join("")}
          </ul>
        </div>`,
        )
        .join("")}
    </div>
  </section>`;
}

const timeline = (title: string, items: TimelineItem[], dir: "left" | "right"): string => `
  <div class="rounded-3xl border border-line bg-surface p-6 sm:p-8" data-reveal="${dir}">
    <h3 class="mb-6 font-semibold">${esc(title)}</h3>
    <ol class="relative space-y-7 border-l-2 border-line pl-6">
      ${items
        .map(
          (it) => `
        <li class="group relative">
          <span class="gradient-bg absolute -left-[33px] top-1 size-4 rounded-full ring-4 ring-surface transition-transform group-hover:scale-125"></span>
          <p class="font-semibold leading-snug transition-colors group-hover:text-accent">${esc(it.title)}</p>
          ${it.meta ? `<p class="mt-0.5 text-xs font-medium uppercase tracking-wider text-accent-2">${esc(it.meta)}</p>` : ""}
          <p class="mt-2 text-sm leading-relaxed text-muted">${esc(it.text)}</p>
        </li>`,
        )
        .join("")}
    </ol>
  </div>`;

function experienceSection(): string {
  return `
  <section id="experience" class="mx-auto max-w-6xl px-5 pt-24 sm:px-8">
    ${sectionTitle("Background", "Experience and education")}
    <div class="grid gap-5 md:grid-cols-2">
      ${timeline("Professional experience", experience, "left")}
      ${timeline("Education & achievements", education, "right")}
    </div>
  </section>`;
}

function projectTiles(): string {
  return `
  <div class="mb-16 grid gap-5 md:grid-cols-3">
    ${projects
      .map(
        (p, n) => `
      <a href="#${p.id}" class="spotlight group flex flex-col rounded-3xl border border-line bg-surface p-6 transition duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10" data-reveal style="--delay:${n * 120}ms">
        <span class="gradient-text animate-gradient mb-6 font-serif text-5xl">0${n + 1}</span>
        <h3 class="mb-2 font-semibold leading-snug">${esc(p.title)}</h3>
        <p class="mb-6 text-sm text-muted">${esc(p.tagline)}</p>
        <span class="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-accent">Read project <span class="transition-transform duration-300 group-hover:translate-x-1.5">→</span></span>
      </a>`,
      )
      .join("")}
  </div>`;
}

function projectArticle(p: Project, n: number): string {
  return `
  <article id="${p.id}" class="mb-10 rounded-[2rem] border border-line bg-surface/60 p-6 backdrop-blur sm:p-10">
    <div class="mb-8 flex flex-col justify-between gap-4 border-b border-line pb-6 sm:flex-row sm:items-end" data-reveal>
      <div>
        <p class="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent-2">Project 0${n + 1} · ${esc(p.kind)}</p>
        <h2 class="font-serif text-3xl tracking-tight sm:text-4xl">${esc(p.title)}</h2>
      </div>
      <a href="${p.notebook}" ${ext} class="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/30 sm:self-auto">View notebook ↗</a>
    </div>

    <div class="grid gap-10 lg:grid-cols-[1fr_1.05fr]">
      <div class="space-y-6">
        ${p.sections
          .map(
            (s, k) => `
          <div data-reveal style="--delay:${k * 70}ms" class="${s.heading === "Main result" ? "rounded-2xl border-l-4 border-accent bg-accent/5 p-4" : ""}">
            <h3 class="mb-1.5 text-sm font-semibold uppercase tracking-wider text-accent">${esc(s.heading)}</h3>
            <p class="leading-relaxed text-ink/85">${esc(s.body)}</p>
          </div>`,
          )
          .join("")}
      </div>

      <div class="space-y-6 lg:sticky lg:top-24 lg:self-start">
        <figure class="group overflow-hidden rounded-2xl border border-line bg-white p-3 shadow-sm transition hover:shadow-xl" data-reveal="zoom">
          <button class="zoom block w-full cursor-zoom-in overflow-hidden rounded-lg" aria-label="Enlarge graph">
            <img src="${p.figure.src}" alt="${esc(p.figure.caption)}" loading="lazy" class="w-full transition-transform duration-700 group-hover:scale-[1.04]" />
          </button>
          <figcaption class="mt-3 px-1 text-xs leading-relaxed text-neutral-500">${esc(p.figure.caption)} <span class="text-neutral-400">Click to enlarge.</span></figcaption>
        </figure>

        <div class="rounded-2xl border border-line bg-surface p-5" data-reveal>
          <p class="mb-4 text-sm font-semibold">${esc(p.metricsTitle)}</p>
          <div class="space-y-3">
            ${p.metrics
              .map(
                (m, k) => `
              <div>
                <div class="mb-1 flex justify-between text-xs"><span class="text-muted">${esc(m.label)}</span><span class="font-semibold tabular-nums">${esc(m.display)}</span></div>
                <div class="h-2.5 overflow-hidden rounded-full bg-line/70">
                  <div class="bar-fill gradient-bg h-full rounded-full" style="width:${(m.value / m.max) * 100}%;--delay:${200 + k * 150}ms"></div>
                </div>
              </div>`,
              )
              .join("")}
          </div>
        </div>

        <div class="rounded-2xl border border-dashed border-line p-5" data-reveal>
          <h3 class="mb-3 text-sm font-semibold">Code &amp; data</h3>
          <div class="mb-3 flex flex-wrap gap-2">
            ${p.resources
              .map(
                (r) =>
                  `<a href="${r.href}" ${ext} class="rounded-full border border-line bg-bg px-3 py-1.5 text-xs font-medium transition hover:-translate-y-0.5 hover:border-accent hover:text-accent">${esc(r.label)} ↗</a>`,
              )
              .join("")}
          </div>
          <p class="text-xs leading-relaxed text-muted">${esc(p.note)}</p>
        </div>
      </div>
    </div>
  </article>`;
}

function projectsSection(): string {
  return `
  <section id="projects" class="mx-auto max-w-6xl px-5 pt-24 sm:px-8">
    ${sectionTitle("Selected work", "Projects")}
    ${projectTiles()}
    ${projects.map(projectArticle).join("")}
  </section>`;
}

function footer(): string {
  return `
  <footer class="mt-16 border-t border-line">
    <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-muted sm:flex-row sm:px-8">
      <p>${esc(profile.name)} · Data Science Portfolio</p>
      <div class="flex gap-4">
        <a href="${profile.github}" ${ext} class="transition hover:text-accent">GitHub</a>
        <a href="${profile.linkedin}" ${ext} class="transition hover:text-accent">LinkedIn</a>
        <a href="#home" class="transition hover:text-accent">Back to top ↑</a>
      </div>
    </div>
  </footer>
  <dialog id="viewer" class="m-auto max-h-[94vh] max-w-[94vw] rounded-2xl border border-line bg-white p-3 shadow-2xl">
    <button class="mb-2 ml-auto block rounded-full border border-neutral-300 px-3 py-1 text-sm text-neutral-700 transition hover:bg-neutral-100" aria-label="Close image">Close ×</button>
    <img alt="Expanded project graph" class="mx-auto block max-h-[80vh] max-w-[86vw] object-contain" />
  </dialog>`;
}

export function renderApp(root: HTMLElement): void {
  root.innerHTML = `
    ${header()}
    <main id="home">
      ${hero()}
      ${skillsSection()}
      ${experienceSection()}
      ${projectsSection()}
    </main>
    ${footer()}`;
}
