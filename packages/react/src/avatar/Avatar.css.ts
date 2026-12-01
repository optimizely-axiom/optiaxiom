import { theme } from "@optiaxiom/globals";

import { rem } from "../utils";
import { recipe, type RecipeVariants, style } from "../vanilla-extract";

import * as styles from "./AvatarGroup.css";

export const avatar = recipe({
  base: [
    {
      alignItems: "center",
      display: "inline-flex",
      flex: "none",
      fontWeight: "500",
      justifyContent: "center",
      overflow: "hidden",
      rounded: "full",
    },
    style({
      userSelect: "none",

      selectors: {
        [`${styles.className} &`]: {
          border: `1px solid ${theme.colors["bg.default"]}`,
        },
      },
    }),
  ],

  variants: {
    /**
     * Control the avatar fallback background and text colors.
     *
     * @deprecated since 3.0.0 - avatars use the neutral color scheme.
     */
    colorScheme: {
      neutral: {
        bg: "bg.avatar.neutral",
        color: "fg.avatar.neutral",
      },
      purple: {
        bg: "bg.avatar.purple",
        color: "fg.avatar.purple",
      },
    },
    /**
     * Control the size of the avatar.
     */
    size: {
      "2xs": [
        {
          fontWeight: "400",
          size: "2xs",
        },
        style({
          fontSize: rem("8px"),
          selectors: {
            [`${styles.className} &:not(:first-child)`]: {
              marginLeft: rem("-1px"),
            },
          },
        }),
      ],
      xs: [
        {
          fontWeight: "400",
          size: "xs",
        },
        style({
          fontSize: theme.fontSize.xs.fontSize,
          selectors: {
            [`${styles.className} &:not(:first-child)`]: {
              marginLeft: rem("-3px"),
            },
          },
        }),
      ],
      sm: [
        {
          size: "sm",
        },
        style({
          fontSize: theme.fontSize.xs.fontSize,
          selectors: {
            [`${styles.className} &:not(:first-child)`]: {
              marginLeft: rem("-5px"),
            },
          },
        }),
      ],
      md: [
        {
          size: "md",
        },
        style({
          fontSize: theme.fontSize.md.fontSize,
          selectors: {
            [`${styles.className} &:not(:first-child)`]: {
              marginLeft: rem("-7px"),
            },
          },
        }),
      ],
      lg: [
        {
          size: "lg",
        },
        style({
          fontSize: theme.fontSize["lg"].fontSize,
          selectors: {
            [`${styles.className} &:not(:first-child)`]: {
              marginLeft: rem("-9px"),
            },
          },
        }),
      ],
      xl: [
        {
          size: "xl",
        },
        style({
          fontSize: theme.fontSize["xl"].fontSize,
          selectors: {
            [`${styles.className} &:not(:first-child)`]: {
              marginLeft: rem("-11px"),
            },
          },
        }),
      ],
      "3xl": [
        {
          size: "3xl",
        },
        style({
          fontSize: rem("32px"),
          selectors: {
            [`${styles.className} &:not(:first-child)`]: {
              marginLeft: rem("-13px"),
            },
          },
        }),
      ],
    },
  },
});

export const fallback = recipe({
  base: {
    alignItems: "center",
    display: "flex",
    justifyContent: "center",
    rounded: "inherit",
    size: "full",
    textTransform: "uppercase",
  },
});

export const icon = recipe({
  base: [
    {
      w: "auto",
    },
  ],
  variants: {
    size: {
      "2xs": { h: "12" },
      xs: [{ h: "16" }, style({ padding: rem("1px") })],
      sm: { h: "16" },
      md: { h: "xs" },
      lg: { h: "sm" },
      xl: { h: "sm" },
      "3xl": { h: "lg" },
    },
  },
});

export type AvatarVariants = RecipeVariants<typeof avatar>;
