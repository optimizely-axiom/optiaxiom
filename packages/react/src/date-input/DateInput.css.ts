import { theme } from "@optiaxiom/globals";

import { recipe, style } from "../vanilla-extract";

const marker = style({});

export const date = recipe({
  base: marker,
});

export const control = recipe({
  base: [
    {
      alignItems: "center",
      display: "flex",
    },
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

    selectors: {
      "&::placeholder": {
        color: theme.colors["fg.tertiary"],
      },
      "&:focus": {
        backgroundColor: theme.colors["bg.accent.subtle"],
      },
      '&[data-type="dayPeriod"]': {
        fieldSizing: "content",
        minWidth: "2ch",
        width: "auto",
      },
      '&[data-type="literal"]': {
        color: theme.colors["fg.tertiary"],
        whiteSpace: "pre",
        width: "auto",
      },
      '&[data-type="year"]': {
        width: "4ch",
      },
    },
  }),
});

export const clear = recipe({
  base: [
    {
      size: "sm",
    },
    style({
      selectors: {
        [`${marker}:is(:not(:focus-within):not(:hover), :has([data-disabled])) &`]:
          {
            visibility: "hidden",
          },
      },
    }),
  ],
});
