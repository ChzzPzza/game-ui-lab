import "../src/tokens.css";
import type { Preview } from "@storybook/react";
import { withDesign } from "@storybook/addon-designs";

export const parameters: Preview["parameters"] = {
  controls: { expanded: true },
  backgrounds: {
    default: "game-dark",
    values: [
      { name: "game-dark", value: "#0E0E0E" },
      { name: "game-gray", value: "#1A1A1A" },
      { name: "game-blue", value: "#0B1020" }
    ]
  }
};

export const globalTypes = {
  accent: {
    name: "Accent",
    description: "Override --color-hud-accent for quick validation",
    defaultValue: "token",
    toolbar: {
      icon: "paintbrush",
      items: [
        { value: "token", title: "Token default" },
        { value: "red",   title: "Red" },
        { value: "neon",  title: "Neon" }
      ]
    }
  }
};

const accentDecorator = (Story, context) => {
  const map = { token: null, red: "#ff0033", neon: "#00ffe0" };
  const v = map[context.globals.accent] ?? null;
  const root = document.documentElement;
  if (v) root.style.setProperty("--color-hud-accent", v);
  else   root.style.removeProperty("--color-hud-accent");
  return Story();
};

export const decorators = [withDesign, accentDecorator];
