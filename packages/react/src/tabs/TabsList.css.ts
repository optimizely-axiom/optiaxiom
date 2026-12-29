import { theme } from "@optiaxiom/globals";

import { rem } from "../utils";
import { recipe, style } from "../vanilla-extract";

export const list = recipe({
  base: [
    {
      display: "flex",
    },
    /**
     * The divider is an inset shadow so the active tab's border paints over
     * it. Not a border: a scrolling list clips children at its border.
     */
    style({
      selectors: {
        '&[data-orientation="horizontal"]': {
          alignItems: "center",
          boxShadow: `inset 0 -1px 0 ${theme.colors["border.tertiary"]}`,
          flexDirection: "row",
          gap: rem("24px"),
        },
        '&[data-orientation="vertical"]': {
          boxShadow: `inset -1px 0 0 ${theme.colors["border.tertiary"]}`,
          flexDirection: "column",
          gap: rem("8px"),
        },
      },
    }),
  ],
});
