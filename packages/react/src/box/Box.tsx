import "@optiaxiom/globals/fonts";
import { createSlot } from "@radix-ui/react-slot";
import {
  type ComponentPropsWithoutRef,
  type ElementType,
  forwardRef,
} from "react";

import type { ExtendProps } from "../utils";

import { version } from "../../package.json";
import { type Sprinkles, sprinkles, sprinklesMerge } from "../sprinkles";
import { extractBoxProps } from "./extractBoxProps";

import * as styles from "./Box.css";

const Slot = createSlot("@optiaxiom/react/Box");

export type BoxProps<T extends ElementType = "div", P = unknown> = ExtendProps<
  ComponentPropsWithoutRef<T>,
  ExtendProps<
    Sprinkles & {
      /**
       * Change the default rendered element for the one passed as a child, merging their props and behavior.
       *
       * Read the {@link https://optimizely-axiom.github.io/optiaxiom/components/#composition Composition guide} for more details.
       */
      asChild?: boolean;
      className?: string;
    },
    P
  >
>;

/**
 * A primitive layout component that provides access to design tokens and
 * styling without custom CSS.
 *
 * Use Box for simple styling (padding, margin, colors, borders) when you
 * don't need flexbox layout features. For flexbox layouts with
 * direction/alignment/gap, use Group instead.
 *
 * Use `extractBoxProps` to separate sprinkle props from the rest when
 * rendering non-div elements with `asChild`.
 *
 * @category layout
 */
export const Box = forwardRef<HTMLDivElement, BoxProps>(
  ({ asChild, className, style, ...props }, ref) => {
    const Comp = asChild ? Slot : "div";
    const { boxProps, restProps } = extractBoxProps(props);
    const sprinkleStyles = sprinkles(boxProps);

    return (
      <Comp
        data-axiom={version}
        ref={ref}
        {...((style || sprinkleStyles.style) && {
          // Own vars win over a parent's passed down through `asChild`, as
          // `sprinklesMerge` does for classes; consumers can't target them.
          style: { ...style, ...sprinkleStyles.style },
        })}
        {...styles.box({}, sprinklesMerge(className, sprinkleStyles.className))}
        {...restProps}
      />
    );
  },
);

Box.displayName = "@optiaxiom/react/Box";
