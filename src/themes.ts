// Color combinations. Each theme sets CSS variables that Tailwind classes read
// (see @theme in style.css), so every `bg-accent`, `text-muted`, etc. follows it.

export interface Theme {
  id: string;
  name: string;
  dark: boolean;
  colors: {
    bg: string;
    surface: string;
    text: string;
    muted: string;
    border: string;
    accent: string;
    accent2: string;
    accent3: string;
    onAccent: string;
  };
}

export const themes: Theme[] = [
  {
    id: "forest",
    name: "Forest",
    dark: false,
    colors: {
      bg: "#fbfbf7", surface: "#ffffff", text: "#232823", muted: "#5a635b", border: "#dfe1d9",
      accent: "#285d4d", accent2: "#6fae7c", accent3: "#e3a95c", onAccent: "#ffffff",
    },
  },
  {
    id: "ocean",
    name: "Ocean",
    dark: false,
    colors: {
      bg: "#f5f9fc", surface: "#ffffff", text: "#13253a", muted: "#506377", border: "#d8e3ec",
      accent: "#1d4e89", accent2: "#00a6c0", accent3: "#6fd3b8", onAccent: "#ffffff",
    },
  },
  {
    id: "sunset",
    name: "Sunset",
    dark: false,
    colors: {
      bg: "#fff9f3", surface: "#ffffff", text: "#2e1b12", muted: "#76594a", border: "#f0dccd",
      accent: "#c2410c", accent2: "#f59e0b", accent3: "#db2777", onAccent: "#ffffff",
    },
  },
  {
    id: "lavender",
    name: "Lavender",
    dark: false,
    colors: {
      bg: "#faf8ff", surface: "#ffffff", text: "#221a35", muted: "#625a78", border: "#e4def3",
      accent: "#6d28d9", accent2: "#a78bfa", accent3: "#ec4899", onAccent: "#ffffff",
    },
  },
  {
    id: "midnight",
    name: "Midnight",
    dark: true,
    colors: {
      bg: "#0b1020", surface: "#121a30", text: "#e6ebf5", muted: "#97a3bd", border: "#24304d",
      accent: "#60a5fa", accent2: "#a78bfa", accent3: "#34d399", onAccent: "#0b1020",
    },
  },
  {
    id: "ember",
    name: "Ember",
    dark: true,
    colors: {
      bg: "#140e0c", surface: "#1e1613", text: "#f6ebe4", muted: "#b39d91", border: "#3a2a23",
      accent: "#ff7a45", accent2: "#ffd166", accent3: "#ef476f", onAccent: "#140e0c",
    },
  },
];

const STORAGE_KEY = "portfolio-theme";

export function applyTheme(theme: Theme): void {
  const root = document.documentElement;
  const c = theme.colors;
  const vars: Record<string, string> = {
    "--bg": c.bg, "--surface": c.surface, "--text": c.text, "--muted": c.muted, "--border": c.border,
    "--accent": c.accent, "--accent-2": c.accent2, "--accent-3": c.accent3, "--on-accent": c.onAccent,
  };
  for (const [k, v] of Object.entries(vars)) root.style.setProperty(k, v);
  root.dataset.theme = theme.id;
  root.style.colorScheme = theme.dark ? "dark" : "light";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", c.bg);
  localStorage.setItem(STORAGE_KEY, theme.id);
}

export function initialTheme(): Theme {
  const saved = localStorage.getItem(STORAGE_KEY);
  const found = themes.find((t) => t.id === saved);
  if (found) return found;
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? themes[4] : themes[0];
}
