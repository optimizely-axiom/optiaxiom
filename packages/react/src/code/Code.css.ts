import { theme } from "@optiaxiom/globals";

import { recipe, style } from "../vanilla-extract";

export const code = recipe({
  base: [
    {
      bg: "bg.default.hovered",
      px: "4",
      rounded: "xs",
    },
    style({
      color: `color-mix(in oklab, ${theme.colors["fg.success"]} 12%, ${theme.colors["fg.default"]})`,
      fontSize: "0.9em",
      fontVariantLigatures: "none",

      selectors: {
        "a &": {
          color: "inherit",
        },
      },
    }),
  ],
});
