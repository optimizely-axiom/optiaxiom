import clsx from "clsx";
import { type ComponentPropsWithoutRef, forwardRef } from "react";

import type { ExtendProps } from "../utils";

import { useSurface } from "../surface";
import { useToggleInputContext } from "./ToggleInputContext";

import * as styles from "./ToggleInputHiddenInput.css";

export type ToggleInputHiddenInputProps = ExtendProps<
  ComponentPropsWithoutRef<"input">,
  {
    /**
     * Whether the input is checked. Use with `onCheckedChange` to control it.
     */
    checked?: ComponentPropsWithoutRef<"input">["checked"];
    /**
     * Whether the input is checked initially, when uncontrolled.
     */
    defaultChecked?: ComponentPropsWithoutRef<"input">["defaultChecked"];
    /**
     * Whether the input is disabled.
     */
    disabled?: ComponentPropsWithoutRef<"input">["disabled"];
    /**
     * The name of the form control element.
     */
    name?: ComponentPropsWithoutRef<"input">["name"];
    /**
     * Handler that is called when the checked state changes.
     */
    onCheckedChange?: (checked: boolean) => void;
    /**
     * Whether selecting this input is required.
     */
    required?: ComponentPropsWithoutRef<"input">["required"];
    /**
     * The value of the form control element.
     */
    value?: ComponentPropsWithoutRef<"input">["value"];
  }
>;

export const ToggleInputHiddenInput = forwardRef<
  HTMLInputElement,
  ToggleInputHiddenInputProps
>(({ className, onChange, onCheckedChange, ...props }, ref) => {
  const { descriptionId, labelId } = useToggleInputContext(
    "@optiaxiom/react/ToggleInputHiddenInput",
  );

  const surface = useSurface("property");
  const { track } = surface ?? {};

  return (
    <input
      aria-describedby={descriptionId}
      aria-labelledby={labelId}
      className={clsx(className, styles.className)}
      onChange={(event) => {
        const checked = event.target.checked;
        onChange?.(event);
        onCheckedChange?.(checked);

        track?.({
          checked,
          name: "toggled",
        });
      }}
      ref={ref}
      type="checkbox"
      {...props}
    />
  );
});

ToggleInputHiddenInput.displayName = "@optiaxiom/react/ToggleInputHiddenInput";
