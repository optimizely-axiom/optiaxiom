import { rem } from "../utils";
import { recipe, style } from "../vanilla-extract";

import * as styles from "../button/ButtonRoot.css";

export const button = recipe({
  base: [
    {
      justifyContent: "space-between",
    },
    style({
      vars: {
        [styles.paddingInlineVar]: rem("8px"),
      },

      minWidth: "0",
    }),
  ],
});

export const content = recipe({
  base: [
    {
      fontSize: "sm",
      transition: "all",
    },
  ],

  variants: {
    filled: {
      false: {
        h: "0",
      },
      true: {
        h: "16",
      },
    },
  },
});

export const label = recipe({
  base: [
    {
      color: "fg.tertiary",
      cursor: "pointer",
      fontFamily: "mono",
      fontWeight: "400",
      maxW: "full",
      textTransform: "uppercase",
      transition: "all",
    },
  ],

  variants: {
    filled: {
      false: {
        fontSize: "md",
      },
      true: {
        fontSize: "xs",
      },
    },
  },
});
