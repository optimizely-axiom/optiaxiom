import { useComposedRefs } from "@radix-ui/react-compose-refs";
import { useId } from "@radix-ui/react-id";
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  useEffect,
  useRef,
} from "react";

import { Box } from "../box";
import { CommandInput } from "../command";
import { resolveItemProperty, useCommandContext } from "../command/internals";
import { useMessages } from "../locale";
import { VisuallyHidden } from "../visually-hidden";
import { useMenuContext } from "./MenuContext";
import { MenuInputChips } from "./MenuInputChips";

import * as styles from "./MenuInput.css";

export type MenuInputProps = ComponentPropsWithoutRef<typeof CommandInput>;

export const MenuInput = forwardRef<HTMLInputElement, MenuInputProps>(
  ({ className, onKeyDown, ...props }, outerRef) => {
    const messages = useMessages();
    const {
      activeItemStack,
      chips,
      defaultInputValue,
      inputRef,
      open,
      palette,
      setActionKey,
      setActiveItemStack,
      setTab,
      size,
      tab,
      tabs,
      tabsVisible,
    } = useMenuContext("@optiaxiom/react/MenuInput");
    const { downshift, highlightedItem, inputValue } = useCommandContext(
      "@optiaxiom/react/MenuInput",
    );
    const ref = useComposedRefs(inputRef, outerRef);
    const hintId = useId();

    const containerRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
      if (!containerRef.current) {
        return;
      }

      const rect = containerRef.current.getBoundingClientRect();
      if (open) {
        containerRef.current.style.minWidth = `${rect.width}px`;
      }
    }, [downshift.inputValue, open]);

    return (
      <Box ref={containerRef} style={{ minWidth: 160 }}>
        <CommandInput
          {...(palette &&
            (activeItemStack.length || chips?.length) && {
              addonBefore: <MenuInputChips />,
            })}
          aria-describedby={tabsVisible ? hintId : undefined}
          aria-label={
            palette && activeItemStack.length
              ? resolveItemProperty(
                  activeItemStack[activeItemStack.length - 1].label,
                  { inputValue },
                )
              : props.placeholder
          }
          initialValue={defaultInputValue}
          onKeyDown={(event) => {
            onKeyDown?.(event);
            if (event.defaultPrevented) {
              return;
            }

            const input = event.target;
            if (!(input instanceof HTMLInputElement)) {
              return;
            }

            if (
              event.key === "Enter" &&
              event.altKey &&
              highlightedItem?.actions?.length
            ) {
              event.preventDefault();
              Object.assign(event, { preventDownshiftDefault: true });
              setActionKey(
                highlightedItem.key ??
                  resolveItemProperty(highlightedItem.label, { inputValue }),
              );
              return;
            }

            if (!input.value && event.key === "Backspace" && size === "lg") {
              event.preventDefault();
              if (activeItemStack.length) {
                setActiveItemStack((stack) => stack.slice(0, -1));
              } else if (palette && chips?.length) {
                chips[chips.length - 1].onRemove?.();
              }
            } else if (
              !input.value &&
              event.key === "ArrowRight" &&
              (typeof highlightedItem?.subOptions === "function" ||
                highlightedItem?.subOptions?.length) &&
              size === "sm"
            ) {
              event.preventDefault();
              downshift.selectItem(highlightedItem);
            } else if (
              (event.key === "ArrowLeft" || event.key === "ArrowRight") &&
              tabsVisible &&
              !event.altKey &&
              !event.ctrlKey &&
              !event.metaKey &&
              !event.shiftKey &&
              !event.nativeEvent.isComposing &&
              !(event.repeat && input.value) &&
              input.selectionStart === input.selectionEnd
            ) {
              /**
               * Left and Right only switch tabs from the edge of the text they
               * point past, so they still move the caret everywhere else.
               */
              const forward =
                (event.key === "ArrowRight") !==
                (getComputedStyle(input).direction === "rtl");
              if (input.selectionStart === (forward ? input.value.length : 0)) {
                event.preventDefault();
                const items = [null, ...tabs];
                const index = items.indexOf(tab) + (forward ? 1 : -1);
                setTab(items[(index + items.length) % items.length]);
              }
            }
          }}
          ref={ref}
          size={size === "sm" ? "md" : "xl"}
          {...styles.input({ size }, className)}
          {...props}
        />
        {tabsVisible && (
          <VisuallyHidden id={hintId}>
            {messages["Left and Right arrows switch tabs."]}
          </VisuallyHidden>
        )}
      </Box>
    );
  },
);

MenuInput.displayName = "@optiaxiom/react/MenuInput";
