import { IconSearch } from "@optiaxiom/icons/IconSearch";
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  useEffect,
  useRef,
} from "react";

import { useEvent } from "../hooks";
import { Input } from "../input";
import { SurfaceProvider } from "../surface";
import { resolveItemProperty, useCommandContext } from "./CommandContext";

export type CommandInputProps = ComponentPropsWithoutRef<typeof Input> & {
  /**
   * The text the input starts with when it mounts.
   */
  initialValue?: string;
};

export const CommandInput = forwardRef<HTMLInputElement, CommandInputProps>(
  ({ initialValue = "", onBlur, onKeyDown, size, ...props }, ref) => {
    const { downshift, highlightedItem, highlightedItemRef, setInputValue } =
      useCommandContext("@optiaxiom/react/CommandInput");
    const resetInputValue = useEvent(() => setInputValue(initialValue));
    useEffect(() => {
      resetInputValue();
    }, [resetInputValue]);

    const preventDownshiftBlurRef = useRef(false);

    return (
      <SurfaceProvider disabled>
        <Input
          addonBefore={<IconSearch />}
          htmlSize={1}
          size={size}
          {...downshift.getInputProps({
            "aria-label": props.placeholder,
            ref,
            ...props,
            onBlur: (event) => {
              onBlur?.(event);
              if (event.defaultPrevented) {
                return;
              }

              if (preventDownshiftBlurRef.current) {
                Object.assign(event, { preventDownshiftDefault: true });
                preventDownshiftBlurRef.current = false;
              }
            },
            onChange: (event) => {
              setInputValue("value" in event.target ? event.target.value : "");
            },
            onKeyDown: (event) => {
              onKeyDown?.(event);
              if (event.defaultPrevented) {
                return;
              }

              if (!(event.target instanceof HTMLInputElement)) {
                return;
              }
              if (!highlightedItem) {
                return;
              }

              const selectedWithSpace =
                !event.target.value && event.key === " ";
              if (
                highlightedItemRef.current instanceof HTMLAnchorElement &&
                !highlightedItem.execute &&
                !resolveItemProperty(highlightedItem.disabledReason) &&
                (selectedWithSpace || event.key === "Enter")
              ) {
                const { view: _view, ...eventInit } = event;

                event.preventDefault();
                Object.assign(event, { preventDownshiftDefault: true });
                if (highlightedItem.external) {
                  eventInit.metaKey = true;
                }
                preventDownshiftBlurRef.current = true;

                highlightedItemRef.current.dispatchEvent(
                  new MouseEvent("click", eventInit),
                );
                downshift.selectItem(highlightedItem);
              } else if (selectedWithSpace) {
                event.preventDefault();
                downshift.selectItem(highlightedItem);
              }
            },
          })}
        />
      </SurfaceProvider>
    );
  },
);

CommandInput.displayName = "@optiaxiom/react/CommandInput";
