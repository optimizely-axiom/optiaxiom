import { theme } from "@optiaxiom/globals";

import { recipe, style } from "../vanilla-extract";

const marker = style({});

export const control = recipe({
  base: [
    {
      alignItems: "center",
      display: "flex",
    },
    marker,
    style({
      cursor: "text",
      fontVariantNumeric: "tabular-nums",
      whiteSpace: "nowrap",
    }),
  ],
});

export const segment = recipe({
  base: style({
    backgroundColor: "transparent",
    border: 0,
    borderRadius: theme.borderRadius.xs,
    caretColor: "transparent",
    color: "inherit",
    font: "inherit",
    outline: "none",
    padding: 0,
    textAlign: "center",
    width: "2ch",

    "@supports": {
      // Sized to the value or placeholder: placeholder letters are wider
      // than digits. The fixed widths are the fallback.
      "(field-sizing: content)": {
        fieldSizing: "content",
        selectors: {
          "&&": {
            width: "auto",
          },
        },
      },
    },

    selectors: {
      "&::placeholder": {
        color: theme.colors["fg.tertiary"],
      },
      // ui-sdk selects the value on focus; the focus background is the only
      // highlight, so a placeholder and a value look the same.
      "&::selection": {
        backgroundColor: "transparent",
      },
      "&:focus": {
        backgroundColor: theme.colors["bg.accent.subtle"],
      },
      "&:focus::placeholder": {
        color: "inherit",
      },
      "&[data-disabled]::placeholder": {
        color: theme.colors["fg.disabled"],
      },
      '&[data-type="dayPeriod"], &[data-type="literal"]': {
        width: "auto",
      },
      // Separators always take the placeholder color.
      '&[data-type="literal"]': {
        color: theme.colors["fg.tertiary"],
        whiteSpace: "pre",
      },
      '&[data-type="year"]': {
        width: "4ch",
      },
      [`${marker}:has([data-disabled]) &[data-type="literal"]`]: {
        color: theme.colors["fg.disabled"],
      },
    },
  }),
});
