import type { ThemeConfig, ThemePresetName } from "./types";

export const themes: Record<string, ThemeConfig> = {
  "obsidian-red": {
    name: "obsidian-red" as ThemePresetName,
    label: "Site Theme",
    description: "Selected site theme",
    tokens: {
  "background": "215 48% 8%",
  "foreground": "210 40% 96%",
  "card": "215 38% 13%",
  "card-foreground": "210 40% 96%",
  "primary": "195 95% 58%",
  "primary-foreground": "215 50% 9%",
  "secondary": "215 32% 19%",
  "muted": "215 30% 16%",
  "muted-foreground": "210 20% 72%",
  "border": "210 28% 27%",
  "radius": ".9rem",
  "card-shadow": "0 18px 55px rgba(0,0,0,.28)",
  "hero-gradient": "radial-gradient(circle at 78% 14%, hsl(195 95% 58% / .20), transparent 38%), radial-gradient(circle at 12% 80%, hsl(215 90% 50% / .12), transparent 42%)",
  "background-pattern": "linear-gradient(hsl(205 70% 85% / .035) 1px, transparent 1px), linear-gradient(90deg, hsl(205 70% 85% / .035) 1px, transparent 1px)",
  "font-sans": "\"Inter\", ui-sans-serif, system-ui, sans-serif",
  "font-heading": "\"Space Grotesk\", ui-sans-serif, system-ui, sans-serif",
  "heading-weight": "700",
  "heading-letter-spacing": "-0.04em"
},
  },
};
