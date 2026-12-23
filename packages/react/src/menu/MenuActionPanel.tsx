import { useMemo, useRef } from "react";

import { Box } from "../box";
import { Command } from "../command";
import { resolveItemProperty, useCommandContext } from "../command/internals";
import { useMessages } from "../locale";
import { listMinWidth } from "../modal/internals";
import { Popover, PopoverAnchor, PopoverContent } from "../popover";
import { Text } from "../text";
import { MenuActionInput } from "./MenuActionInput";
import { useMenuContext } from "./MenuContext";
import { MenuListbox } from "./MenuListbox";
import { MenuSubProvider } from "./MenuSubContext";

export function MenuActionPanel() {
  const messages = useMessages();
  const { actionKey, inputRef, onSelect, setActionKey } = useMenuContext(
    "@optiaxiom/react/MenuActionPanel",
  );
  const { highlightedItemRef, inputValue, items, setInputValue } =
    useCommandContext("@optiaxiom/react/MenuActionPanel");

  const item = useMemo(
    () =>
      actionKey === null
        ? undefined
        : items.find(
            (option) =>
              (option.key ??
                resolveItemProperty(option.label, { inputValue })) ===
              actionKey,
          ),
    [actionKey, inputValue, items],
  );
  const options = useMemo(
    () =>
      (item?.actions ?? []).map((action, index) => ({
        ...action,
        shortcut: index < 9 ? String(index + 1) : undefined,
      })),
    [item],
  );

  const contentRef = useRef<HTMLDivElement>(null);
  const panelInputRef = useRef<HTMLInputElement>(null);
  const itemRef = useRef<HTMLDivElement | null>(null);

  if (!item) {
    return null;
  }

  const label = messages["Actions for {label}"](
    resolveItemProperty(item.label, { inputValue }),
  );
  const detail = resolveItemProperty(item.detail, { inputValue });
  const close = (typed?: string) => {
    setActionKey(null);
    inputRef.current?.focus();
    if (typed) {
      setInputValue((inputValue ?? "") + typed);
    }
  };

  return (
    <Popover onOpenChange={(open) => !open && close()} open>
      <PopoverAnchor virtualRef={highlightedItemRef} />
      <PopoverContent
        align="start"
        aria-label={label}
        maxH="lg"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          inputRef.current?.focus();
        }}
        onPointerDown={(event) => {
          event.stopPropagation();
          if (
            event.target instanceof Element &&
            event.target.closest('[role="option"]')
          ) {
            return;
          }
          event.preventDefault();
          panelInputRef.current?.focus();
        }}
        p="4"
        ref={contentRef}
        side="right"
        sideOffset={8}
        {...listMinWidth()}
      >
        <Box px="8" py="6">
          <Text fontWeight="600" truncate>
            {resolveItemProperty(item.label, { inputValue })}
          </Text>
          {detail && (
            <Text color="fg.secondary" fontSize="sm" truncate>
              {detail}
            </Text>
          )}
        </Box>
        <Command
          enabled
          onSelect={(action, { dismiss }) => {
            setActionKey(null);
            inputRef.current?.focus();
            onSelect(action, { dismiss });
          }}
          options={options}
        >
          <MenuActionInput
            aria-label={label}
            onClose={close}
            placeholder={label}
            ref={panelInputRef}
          />
          <MenuSubProvider
            contentRef={contentRef}
            inputRef={panelInputRef}
            itemRef={itemRef}
            open={false}
            setOpen={() => {}}
          >
            <MenuListbox />
          </MenuSubProvider>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

MenuActionPanel.displayName = "@optiaxiom/react/MenuActionPanel";
