import { createSprinklesMerge } from "./createSprinklesMerge";
import { responsiveSpacingProps } from "./responsiveSpacing";

// eslint-disable-next-line local/prefer-styles-import
import { responsiveProps, unresponsiveProps } from "./properties.css";

export const sprinklesMerge = createSprinklesMerge(
  unresponsiveProps,
  responsiveSpacingProps,
  responsiveProps,
);
