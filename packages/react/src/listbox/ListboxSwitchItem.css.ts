import { rem } from "../utils";
import { recipe, style } from "../vanilla-extract";

export const toggle = recipe({
  base: [
    {
      display: "inline-flex",
    },
    style({
      position: "relative",

      selectors: {
        "&::before": {
          content: "",
          inset: `${rem("-12px")} ${rem("-4px")}`,
          position: "absolute",
        },
      },
    }),
  ],
});
