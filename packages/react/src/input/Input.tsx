import { createSlot } from "@radix-ui/react-slot";
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  type ReactNode,
} from "react";

import { extractBoxProps } from "../box";
import { SuggestionPopover } from "../suggestion";
import { fallbackSpan } from "../utils";
import { InputAddon } from "./InputAddon";
import { InputControl, type InputControlProps } from "./InputControl";
import { InputRoot } from "./InputRoot";

import * as styles from "./Input.css";

const Slot = createSlot("@optiaxiom/react/Input");

export type InputProps = InputControlProps<
  "input",
  Pick<ComponentPropsWithoutRef<typeof InputRoot>, "addonPointerEvents"> &
    styles.InputVariants & {
      /**
       * Display content inside the input at the end.
       */
      addonAfter?: ReactNode;
      /**
       * Display content inside the input at the start.
       */
      addonBefore?: ReactNode;
      /**
       * Whether the input should be focused on mount.
       */
      autoFocus?: boolean;
      /**
       * Control the native input `size` attribute.
       */
      htmlSize?: number;
      /**
       * A regular expression the whole value must match to be valid. Browsers
       * compile it with the `v` flag and ignore it if it fails to compile, so
       * escape `-` and `/` inside a character class (`[a-z0-9\-\/]`).
       */
      pattern?: ComponentPropsWithoutRef<"input">["pattern"];
      /**
       * The input type.
       */
      type?: ComponentPropsWithoutRef<"input">["type"];
    }
>;

/**
 * Basic text field for capturing user input.
 *
 * With `maxLength`, wrap it in a `Field` with `showCount` to show the
 * character count.
 *
 * @category form
 * @since 0.1.0
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      addonAfter,
      addonBefore,
      addonPointerEvents,
      appearance = "default",
      asChild,
      children,
      className,
      htmlSize,
      size = "md",
      style,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "input";
    const { boxProps, restProps } = extractBoxProps(props);

    return (
      <InputRoot
        addonPointerEvents={addonPointerEvents}
        style={style}
        {...styles.root({ size }, className)}
        {...boxProps}
      >
        {addonBefore && (
          <InputAddon asChild {...styles.addon()}>
            {fallbackSpan(addonBefore)}
          </InputAddon>
        )}

        <InputControl
          asChild
          size={size}
          {...styles.input({ appearance, size })}
          {...restProps}
        >
          <Comp ref={ref} size={htmlSize}>
            {children}
          </Comp>
        </InputControl>

        <InputAddon {...styles.addon()}>
          <SuggestionPopover disabled={restProps.disabled} />
          {addonAfter}
        </InputAddon>
      </InputRoot>
    );
  },
);

Input.displayName = "@optiaxiom/react/Input";
