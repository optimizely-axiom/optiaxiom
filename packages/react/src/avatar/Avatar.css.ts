import { theme } from "@optiaxiom/globals";

import { rem } from "../utils";
import {
  createVar,
  recipe,
  type RecipeVariants,
  style,
} from "../vanilla-extract";

import * as styles from "./AvatarGroup.css";

export const avatar = recipe({
  base: [
    {
      alignItems: "center",
      display: "inline-flex",
      flex: "none",
      fontWeight: "500",
      justifyContent: "center",
      rounded: "full",
    },
    style({
      position: "relative",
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
    overflow: "hidden",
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

const diameterVar = createVar();
const ringVar = createVar();
const small = style({
  vars: { [diameterVar]: rem("6px"), [ringVar]: rem("1.5px") },
});
const medium = style({
  vars: { [diameterVar]: rem("10px"), [ringVar]: rem("2px") },
});
const large = style({
  vars: { [diameterVar]: rem("12px"), [ringVar]: rem("2px") },
});
const huge = style({
  vars: { [diameterVar]: rem("20px"), [ringVar]: rem("2px") },
});

export const presence = recipe({
  base: [
    {
      alignItems: "center",
      bg: "current",
      display: "flex",
      justifyContent: "center",
      pointerEvents: "none",
      rounded: "full",
      // Keeps the dot above the next avatar in an AvatarGroup.
      z: "10",
    },
    style({
      // Centers the dot on the circle edge at 45 degrees, r(1 - 1/sqrt(2)) in
      // from each side, so it overlaps the avatar at every size.
      bottom: `calc(14.645% - ${diameterVar} / 2)`,
      boxShadow: `0 0 0 ${ringVar} ${theme.colors["bg.default"]}`,
      height: diameterVar,
      position: "absolute",
      right: `calc(14.645% - ${diameterVar} / 2)`,
      width: diameterVar,
    }),
  ],
  variants: {
    /**
     * Match the dot to the avatar size.
     */
    size: {
      "2xs": small,
      xs: small,
      sm: small,
      md: medium,
      lg: medium,
      xl: large,
      "3xl": huge,
    },
    /**
     * Show the presence status of the user.
     */
    status: {
      away: { color: "fg.warning" },
      busy: { color: "fg.error" },
      deactivated: { color: "fg.error" },
      offline: { color: "fg.tertiary" },
      online: { color: "fg.success" },
      paused: { color: "fg.tertiary" },
    },
  },
});

export const cross = recipe({
  base: [
    {
      // Dark on the lighter dark-theme dots, white on the light-theme ones.
      color: "fg.default.inverse",
    },
    style({
      height: `calc(${diameterVar} * 0.6)`,
      width: `calc(${diameterVar} * 0.6)`,
    }),
  ],
});

export type AvatarVariants = RecipeVariants<typeof avatar>;
export type PresenceVariants = RecipeVariants<typeof presence>;
