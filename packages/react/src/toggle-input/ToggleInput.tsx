import { useId } from "@radix-ui/react-id";
import { createSlot } from "@radix-ui/react-slot";
import { forwardRef } from "react";

import { type BoxProps, extractBoxProps } from "../box";
import { Group } from "../group";
import { ToggleInputProvider } from "./ToggleInputContext";

import * as styles from "./ToggleInput.css";

const Slot = createSlot("@optiaxiom/react/ToggleInput");

export type ToggleInputProps = BoxProps<"label">;

export const ToggleInput = forwardRef<HTMLLabelElement, ToggleInputProps>(
  ({ asChild, children, className, onMouseDown, ...props }, ref) => {
    const Comp = asChild ? Slot : "label";
    const { boxProps, restProps } = extractBoxProps(props);

    const descriptionId = useId();
    const labelId = useId();

    return (
      <ToggleInputProvider descriptionId={descriptionId} labelId={labelId}>
        <Group asChild {...styles.toggleInput({}, className)} {...boxProps}>
          <Comp
            onMouseDown={(event) => {
              onMouseDown?.(event);
              if (!event.defaultPrevented && event.detail > 1) {
                event.preventDefault();
              }
            }}
            ref={ref}
            {...restProps}
          >
            {children}
          </Comp>
        </Group>
      </ToggleInputProvider>
    );
  },
);

ToggleInput.displayName = "@optiaxiom/react/ToggleInput";
