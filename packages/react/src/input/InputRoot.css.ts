import { theme } from "@optiaxiom/globals";

import { groupStyle } from "../button/groupStyle";
import { recipe, style } from "../vanilla-extract";

import * as styles from "./InputControl.css";

const marker = styles.className;

export const root = recipe({
  base: [
    {
      gap: "0",
    },
    style({
      backgroundColor: theme.colors["bg.default"],
      borderColor: theme.colors["border.default"],
      borderRadius: theme.borderRadius.md,
      borderWidth: "1px",
      color: theme.colors["fg.default"],
      position: "relative",

      "@media": {
        "(hover: hover)": {
          selectors: {
            "&:hover": {
              borderColor: theme.colors["border.control"],
            },
          },
        },
      },

      selectors: {
        [`&:has(${marker}:focus-within)`]: {
          zIndex: "1",
        },
        [`&:has(${marker}:focus-within:is([data-invalid]))`]: {
          outline: `2px solid ${theme.colors["border.focus.error"]}`,
          outlineOffset: "2px",
        },
        [`&:has(${marker}:focus-within:not([data-invalid]))`]: {
          outline: `2px solid ${theme.colors["border.focus"]}`,
          outlineOffset: "2px",
        },
        [`&:has(${marker}:focus-within:not([data-invalid]):not([data-readonly]))`]:
          {
            borderColor: theme.colors["border.control"],
          },

        [`&:has(${marker}:is([data-invalid]))`]: {
          borderColor: theme.colors["border.error"],
        },
        [`&:has(${marker}:is([data-readonly]))`]: {
          backgroundColor: theme.colors["bg.page"],
          borderColor: theme.colors["border.tertiary"],
        },

        [`&:has(${marker}:is([data-disabled]))`]: {
          backgroundColor: theme.colors["bg.page"],
          borderColor: theme.colors["border.default"],
          color: theme.colors["border.control"],
        },
        ...groupStyle(),
      },
    }),
  ],
});
