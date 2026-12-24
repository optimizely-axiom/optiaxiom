import { useEffect, useRef, useState } from "react";

import { useCommandContext } from "../command/internals";
import { Group } from "../group";
import { useTimeout } from "../hooks";
import { useMessages } from "../locale";
import { Separator } from "../separator";
import { Tabs, TabsList, TabsTrigger } from "../tabs";
import { VisuallyHidden } from "../visually-hidden";
import { useMenuContext } from "./MenuContext";

export function MenuTabs({
  emptyText,
}: {
  /**
   * The empty state of the picked tab, or `null` while it has options.
   */
  emptyText: null | string;
}) {
  const messages = useMessages();
  const { setTab, size, tab, tabs, tabsAddon, tabsVisible } = useMenuContext(
    "@optiaxiom/react/MenuTabs",
  );
  const { setHighlightedIndex } = useCommandContext(
    "@optiaxiom/react/MenuTabs",
  );

  /**
   * Speaks the picked tab, or its empty state once nothing matches. Waits
   * before speaking so arrowing across tabs or typing only announces where it
   * settles, and clears afterwards so a later change is spoken again. Each
   * announcement gets a new `key`: a screen reader skips a live region whose
   * text didn't change.
   */
  const [spoken, setSpoken] = useState<{ key: number; text: string }>();
  const spokenRef = useRef({ emptyText, tab });
  const { clear, start } = useTimeout();
  useEffect(() => {
    const tabChanged = spokenRef.current.tab !== tab;
    const emptyChanged = spokenRef.current.emptyText !== emptyText;
    spokenRef.current = { emptyText, tab };
    if (tabChanged) {
      // The list changed under Command, so highlight its first option again.
      setHighlightedIndex(-1);
    }

    const text = tabChanged
      ? (emptyText ?? messages["Showing {tab}"](tab ?? messages["All"]))
      : emptyChanged && emptyText;
    if (text) {
      start(() => {
        setSpoken((spoken) => ({ key: (spoken?.key ?? 0) + 1, text }));
        start(() => setSpoken(undefined), 3000);
      }, 500);
    } else if (emptyChanged) {
      // Options arrived before the empty state was spoken.
      clear();
    }
  }, [clear, emptyText, messages, setHighlightedIndex, start, tab]);

  if (!tabsVisible) {
    return null;
  }

  return (
    <>
      {/* Manual activation: focusing a tab with the arrow keys doesn't
          replace the list until Enter or Space picks it. */}
      <Group alignItems="stretch">
        {tabsAddon && (
          <Group
            borderB="1"
            borderColor="border.tertiary"
            flex="none"
            gap="8"
            pl={size === "lg" ? "16" : "4"}
            pr="8"
          >
            {tabsAddon}
            <Separator orientation="vertical" />
          </Group>
        )}
        <Tabs
          activationMode="manual"
          flex="1"
          minW="0"
          value={String(tabs.indexOf(tab ?? "") + 1)}
        >
          <TabsList
            aria-label={messages["Filters"]}
            overflowX="auto"
            overflowY="hidden"
            pl={tabsAddon ? undefined : size === "lg" ? "16" : "4"}
            pr={size === "lg" ? "16" : "4"}
          >
            {[null, ...tabs].map((item, index) => (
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
                onClick={() => setTab(item)}
                value={String(index)}
              >
                {item ?? messages["All"]}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </Group>
      <VisuallyHidden role="status">
        {spoken && <span key={spoken.key}>{spoken.text}</span>}
      </VisuallyHidden>
    </>
  );
}

MenuTabs.displayName = "@optiaxiom/react/MenuTabs";
