import { useEffect, useState } from "react";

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

  const [fits, setFits] = useState(true);
  useEffect(() => {
    const check = () => {
      const rect = highlightedItemRef.current?.getBoundingClientRect();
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
      <PopoverAnchor virtualRef={highlightedItemRef} />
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
