import { useId } from "@radix-ui/react-id";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { useCommandContext } from "../command/internals";
import { useTimeout } from "../hooks";
import { useMessages } from "../locale";
import { useMenuContext } from "../menu/internals";
import { Tabs, TabsList, TabsTrigger } from "../tabs";
import { VisuallyHidden } from "../visually-hidden";
import { useSpotlightContext } from "./SpotlightContext";

export function SpotlightTabs() {
  const messages = useMessages();
  const { activeItemStack, inputRef } = useMenuContext(
    "@optiaxiom/react/SpotlightTabs",
  );
  const { categories, category, setCategory } = useSpotlightContext(
    "@optiaxiom/react/SpotlightTabs",
  );
  const { setHighlightedIndex } = useCommandContext(
    "@optiaxiom/react/SpotlightTabs",
  );
  // Inside a sub-menu the list holds that item's sub-options, not categories.
  const visible = categories.length > 0 && activeItemStack.length === 0;

  const hintId = useId();
  /**
   * Focus stays in the input while Left and Right switch tabs, so the input
   * carries the hint. Set on the DOM node: `MenuContent` renders the input and
   * doesn't take props for it.
   */
  useLayoutEffect(() => {
    const input = inputRef.current;
    if (!visible || !input) {
      return;
    }

    input.setAttribute("aria-describedby", hintId);
    return () => input.removeAttribute("aria-describedby");
  }, [hintId, inputRef, visible]);

  /**
   * Waits before speaking so arrowing across tabs only announces the tab it
   * lands on, and clears afterwards so a later change is spoken again. Each
   * announcement gets a new `key`: a screen reader skips a live region whose
   * text didn't change.
   */
  const [spoken, setSpoken] = useState<{ key: number; text: string }>();
  const spokenCategoryRef = useRef(category);
  const { start } = useTimeout();
  useEffect(() => {
    if (spokenCategoryRef.current === category) {
      return;
    }

    spokenCategoryRef.current = category;
    // The list changed under Command, so highlight its first option again.
    setHighlightedIndex(-1);
    const text = messages["Showing {category}"](category ?? messages["All"]);
    start(() => {
      setSpoken((spoken) => ({ key: (spoken?.key ?? 0) + 1, text }));
      start(() => setSpoken(undefined), 3000);
    }, 500);
  }, [category, messages, setHighlightedIndex, start]);

  if (!visible) {
    return null;
  }

  return (
    <>
      {/* Manual activation: focusing a tab with the arrow keys doesn't
          replace the list until Enter or Space picks it. */}
      <Tabs
        activationMode="manual"
        px="16"
        value={String(
          categories.findIndex(({ label }) => label === category) + 1,
        )}
      >
        <TabsList aria-label={messages["Categories"]} overflowX="auto">
          {[null, ...categories].map((item, index) => (
            <TabsTrigger
              /**
               * The list below is the only panel, and it isn't a Radix
               * `TabsContent`, so the generated panel id points at nothing.
               */
              aria-controls={undefined}
              key={index}
              /**
               * Not `onValueChange`: `MenuContent` cancels `pointerdown` to keep
               * focus in the input, which also stops the `mousedown` that Radix
               * activates tabs on.
               */
              onClick={() => setCategory(item)}
              value={String(index)}
            >
              {item?.label ?? messages["All"]}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <VisuallyHidden id={hintId}>
        {messages["Left and Right arrows switch categories."]}
      </VisuallyHidden>
      <VisuallyHidden role="status">
        {spoken && <span key={spoken.key}>{spoken.text}</span>}
      </VisuallyHidden>
    </>
  );
}

SpotlightTabs.displayName = "@optiaxiom/react/SpotlightTabs";
