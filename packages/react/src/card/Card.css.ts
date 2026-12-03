import { theme } from "@optiaxiom/globals";

import { recipe, style } from "../vanilla-extract";

import * as coverStyles from "../cover/Cover.css";
import * as cardRadioStyles from "./CardRadio.css";

export const className = style({});

const ring = (color: string) => `0 0 0 2px ${color}`;

export const card = recipe({
  base: [
    className,
    {
      alignItems: "start",
      bg: "bg.default",
      border: "1",
      color: "fg.default",
      flexDirection: "column",
      fontSize: "md",
      gap: "8",
      p: "16",
    },
    style({
      vars: {
        [coverStyles.borderRadiusVar]: theme.borderRadius.lg,
      },

      borderColor: theme.colors["border.tertiary"],
      borderRadius: theme.borderRadius.lg,
      position: "relative",

      "@media": {
        "(hover: hover)": {
          selectors: {
            [`&:has(${cardRadioStyles.className} input:not(:disabled):not(:checked)):hover`]:
              {
                borderColor: theme.colors["border.default"],
                boxShadow: ring(theme.colors["border.default"]),
              },
          },
        },
      },

      selectors: {
        [`&:has(${cardRadioStyles.className})`]: {
          borderColor: theme.colors["border.default"],
          transition: `border-color ${theme.duration.sm} ease, box-shadow ${theme.duration.sm} ease`,
        },
        [`&:has(${cardRadioStyles.className} input:checked)`]: {
          borderColor: theme.colors["border.control"],
          boxShadow: ring(theme.colors["border.control"]),
        },
        [`&:has(${cardRadioStyles.className} input:checked:focus-visible)`]: {
          borderColor: theme.colors["border.default"],
          boxShadow: ring(theme.colors["border.default"]),
        },
        [`&:has(${cardRadioStyles.className} input:focus-visible)`]: {
          outline: `2px solid ${theme.colors["border.focus"]}`,
          outlineOffset: "2px",
        },
      },
    }),
  ],
});
