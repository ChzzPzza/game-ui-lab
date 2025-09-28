# still in .storybook/
@'
import "../src/tokens.css";
import type { Preview } from "@storybook/react";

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
'@ | Set-Content -Encoding UTF8 .\preview.ts
