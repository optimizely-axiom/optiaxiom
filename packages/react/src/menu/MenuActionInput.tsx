import { type ComponentPropsWithoutRef, forwardRef } from "react";

import { CommandInput } from "../command";
import { useCommandContext } from "../command/internals";
import { VisuallyHidden } from "../visually-hidden";

export type MenuActionInputProps = ComponentPropsWithoutRef<
  typeof CommandInput
> & {
  /**
   * Close the panel. Receives the typed character when typing closed it.
   */
  onClose: (typed?: string) => void;
};

export const MenuActionInput = forwardRef<
  HTMLInputElement,
  MenuActionInputProps
>(({ onClose, ...props }, ref) => {
  const { downshift, items } = useCommandContext(
    "@optiaxiom/react/MenuActionInput",
  );

  return (
    <VisuallyHidden>
      <CommandInput
        autoFocus
        onKeyDown={(event) => {
          if (event.key === "Tab") {
            event.preventDefault();
          } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            onClose();
          } else if (/^[1-9]$/.test(event.key)) {
            event.preventDefault();
            const item = items[Number(event.key) - 1];
            if (item) {
              downshift.selectItem(item);
            }
          } else if (
            event.key.length === 1 &&
            !event.metaKey &&
            !event.ctrlKey &&
            !event.altKey
          ) {
            event.preventDefault();
            onClose(event.key);
          }
        }}
        ref={ref}
        {...props}
      />
    </VisuallyHidden>
  );
});

MenuActionInput.displayName = "@optiaxiom/react/MenuActionInput";
