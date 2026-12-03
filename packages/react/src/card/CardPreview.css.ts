import { rem } from "../utils";
import { recipe, style } from "../vanilla-extract";

import * as coverStyles from "../cover/Cover.css";

export const preview = recipe({
  base: [
    {
      alignSelf: "stretch",
      display: "grid",
      placeItems: "center",
    },
    style({
      // The preview sits inside the card border, so its corners follow the inner curve.
      borderTopLeftRadius: `calc(${coverStyles.borderRadiusVar} - 1px)`,
      borderTopRightRadius: `calc(${coverStyles.borderRadiusVar} - 1px)`,
      margin: `${rem("-16px")} ${rem("-16px")} ${rem("8px")}`,
    }),
  ],
});

export const content = recipe({
  base: [
    {
      placeItems: "center",
    },
    style({
      borderRadius: "inherit",
      display: "grid",
      gridArea: "1 / 1",
      placeSelf: "stretch",
    }),
  ],
});

export const overlay = recipe({
  base: [
    {
      display: "flex",
      flexWrap: "wrap",
    },
    style({
      // Not positioned, so a `Cover` inside an addon spans the whole card.
      // Sized as empty, so addons never grow the preview.
      contain: "size",
      gridArea: "1 / 1",
      padding: rem("16px"),
      placeContent: "space-between",
      placeSelf: "stretch",
    }),
  ],
});
