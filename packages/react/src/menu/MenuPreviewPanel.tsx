import { useEffect, useRef, useState } from "react";

import { resolveItemProperty, useCommandContext } from "../command/internals";
import { useTimeout } from "../hooks";
import { useMessages } from "../locale";
import { Popover, PopoverAnchor, PopoverContent } from "../popover";
import { useMenuContext } from "./MenuContext";

export function MenuPreviewPanel() {
  const messages = useMessages();
  const { actionKey, inputRef, previewId, setOpen, size } = useMenuContext(
    "@optiaxiom/react/MenuPreviewPanel",
  );
  const { highlightedItem, highlightedItemRef, inputValue } = useCommandContext(
    "@optiaxiom/react/MenuPreviewPanel",
  );

  const preview =
    size === "lg" && actionKey === null && highlightedItem
      ? resolveItemProperty(highlightedItem.preview, { inputValue })
      : undefined;

  const hasPreview = !!preview;
  const [ready, setReady] = useState(false);
  const { clear, start } = useTimeout();
  useEffect(() => {
    if (hasPreview) {
      start(() => setReady(true), 500);
    } else {
      clear();
      setReady(false);
    }
  }, [clear, hasPreview, start]);

  /**
   * The highlighted row's top and height, but the dialog's left and right:
   * the row stops short of the dialog edge when the list shows a scrollbar.
   */
  const anchorRef = useRef({
    getBoundingClientRect: () => {
      const row = highlightedItemRef.current;
      const rect = row?.getBoundingClientRect() ?? new DOMRect();
      const dialog = row?.closest('[role="dialog"]')?.getBoundingClientRect();
      return dialog
        ? new DOMRect(dialog.left, rect.top, dialog.width, rect.height)
        : rect;
    },
  });

  const [fits, setFits] = useState(true);
  useEffect(() => {
    const check = () => {
      const rect = highlightedItemRef.current
        ? anchorRef.current.getBoundingClientRect()
        : undefined;
      setFits(!rect || window.innerWidth - rect.right >= 328);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [highlightedItem, highlightedItemRef]);

  if (!highlightedItem || !preview || !ready || !fits) {
    return null;
  }

  return (
    <Popover modal={false} open>
      <PopoverAnchor virtualRef={anchorRef} />
      <PopoverContent
        align="start"
        aria-label={messages["Preview of {label}"](
          resolveItemProperty(highlightedItem.label, { inputValue }),
        )}
        id={previewId}
        maxH="lg"
        maxW="xs"
        onCloseAutoFocus={(event) => event.preventDefault()}
        onEscapeKeyDown={() => setOpen(false)}
        onInteractOutside={(event) => event.preventDefault()}
        onOpenAutoFocus={(event) => event.preventDefault()}
        onPointerDown={(event) => {
          event.preventDefault();
          inputRef.current?.focus();
        }}
        p="0"
        role="region"
        side="right"
        sideOffset={8}
      >
        {preview}
      </PopoverContent>
    </Popover>
  );
}

MenuPreviewPanel.displayName = "@optiaxiom/react/MenuPreviewPanel";
