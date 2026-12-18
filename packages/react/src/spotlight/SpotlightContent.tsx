import { useHotkeys } from "@mantine/hooks";
import { type ComponentPropsWithoutRef, forwardRef } from "react";

import { useMessages } from "../locale";
import { MenuContent } from "../menu";
import { MenuContentSlotProvider, useMenuContext } from "../menu/internals";
import { useSpotlightContext } from "./SpotlightContext";
import { SpotlightTabs } from "./SpotlightTabs";

export type SpotlightContentProps = ComponentPropsWithoutRef<
  typeof MenuContent
>;

/**
 * @group Spotlight
 */
export const SpotlightContent = forwardRef<
  HTMLDivElement,
  SpotlightContentProps
>(({ onKeyDown, ...props }, ref) => {
  const messages = useMessages();

  // Bound here, once per Spotlight, so any number of triggers (or none) share
  // the shortcut. This component stays rendered while the dialog is closed.
  const { activeItemStack, inputRef, open, setOpen } = useMenuContext(
    "@optiaxiom/react/SpotlightContent",
  );
  const { categories, category, disableHotkey, setCategory } =
    useSpotlightContext("@optiaxiom/react/SpotlightContent");
  useHotkeys(disableHotkey ? [] : [["mod+K", () => setOpen(!open)]]);

  return (
    <MenuContentSlotProvider tabs={<SpotlightTabs />}>
      <MenuContent
        aria-label={messages["Quick search"]}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (event.defaultPrevented) {
            return;
          }

          const input = inputRef.current;
          if (
            (event.key !== "ArrowLeft" && event.key !== "ArrowRight") ||
            event.target !== input ||
            !input ||
            !categories.length ||
            activeItemStack.length ||
            event.altKey ||
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.nativeEvent.isComposing ||
            (event.repeat && input.value)
          ) {
            return;
          }

          /**
           * Left and Right only switch tabs from the edge of the text they point
           * past, so they still move the caret everywhere else.
           */
          const forward =
            (event.key === "ArrowRight") !==
            (getComputedStyle(input).direction === "rtl");
          if (
            input.selectionStart !== input.selectionEnd ||
            input.selectionStart !== (forward ? input.value.length : 0)
          ) {
            return;
          }

          event.preventDefault();
          const tabs = [null, ...categories];
          const index = tabs.findIndex(
            (tab) => (tab?.label ?? null) === category,
          );
          setCategory(
            tabs[(index + (forward ? 1 : -1) + tabs.length) % tabs.length],
          );
        }}
        ref={ref}
        {...props}
      />
    </MenuContentSlotProvider>
  );
});

SpotlightContent.displayName = "@optiaxiom/react/SpotlightContent";
