import { useComposedRefs } from "@radix-ui/react-compose-refs";
import { useId } from "@radix-ui/react-id";
import clsx from "clsx";
import { forwardRef, useEffect, useMemo, useRef, useState } from "react";

import type { ExcludeProps } from "../utils";

import { type BoxProps } from "../box";
import { Command } from "../command";
import { resolveItemProperty, useCommandContext } from "../command/internals";
import { useMessages } from "../locale";
import { listMinWidth } from "../modal/internals";
import { PopoverAnchor, PopoverContent } from "../popover";
import { usePopoverContext } from "../popover/internals";
import { VisuallyHidden } from "../visually-hidden";
import { useMenuContext } from "./MenuContext";
import { MenuListbox } from "./MenuListbox";
import { MenuSubProvider, useMenuSubContext } from "./MenuSubContext";
import { MenuSubInput } from "./MenuSubInput";

import * as styles from "./MenuDialogContent.css";

export type MenuSubContentProps = ExcludeProps<
  BoxProps<typeof PopoverContent>,
  "alignOffset" | "maxH" | "maxW" | "minW" | "sideOffset"
>;

export const MenuSubContent = forwardRef<HTMLDivElement, MenuSubContentProps>(
  ({ align = "start", className, side = "right", ...props }, outerRef) => {
    const {
      onSelect,
      setFocusVisible,
      setOpen: setRootMenuOpen,
      size,
    } = useMenuContext("@optiaxiom/react/MenuSubContent");
    const {
      highlightedItem: item,
      inputValue: parentInputValue,
      setInputValue: setParentInputValue,
    } = useCommandContext("@optiaxiom/react/MenuSubContent");
    const {
      contentRef: parentContentRef,
      inputRef: parentInputRef,
      itemRef: parentItemRef,
      setOpen,
    } = useMenuSubContext("@optiaxiom/react/MenuSubContent");
    const { open, presence } = usePopoverContext(
      "@optiaxiom/react/MenuSubContent",
    );

    const labelId = useId();
    const messages = useMessages();
    const ref = useComposedRefs(parentContentRef, outerRef);

    // Options are often rebuilt on every render (e.g. async search results),
    // so the parent item's object identity can't tell a new submenu apart.
    const itemKey =
      item &&
      (item.key ??
        resolveItemProperty(item.label, { inputValue: parentInputValue }));

    const [inputValue, setInputValue] = useState("");
    const options = useMemo(
      () => resolveItemProperty(item?.subOptions, { inputValue }) ?? [],
      [inputValue, item],
    );
    const contentRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const itemRef = useRef<HTMLDivElement | null>(null);

    const [subMenuOpen, setSubMenuOpen] = useState(false);
    useEffect(() => {
      if (!open) {
        setSubMenuOpen(false);
      }
    }, [open]);
    useEffect(() => {
      return () => {
        setInputValue("");
        setSubMenuOpen(false);
      };
    }, [itemKey]);

    // In the dialog, actions anchor to the row's …: the row spans the
    // dialog, so beside it neither side fits and the card can't flip.
    //
    // The dialog recedes while the actions are open, so report where the
    // button ends up: the card lands in place on its first frame and picks its
    // side from the final geometry.
    const anchorRef = useMemo(
      () => ({
        current: {
          getBoundingClientRect: () => {
            const button =
              size === "lg" &&
              parentItemRef.current?.querySelector("[data-row-actions]");
            const dialog =
              button && button.closest<HTMLElement>('[role="dialog"]');
            if (!button || !dialog) {
              return (
                parentItemRef.current?.getBoundingClientRect() ?? new DOMRect()
              );
            }

            // Scaling about the dialog's top center leaves that point fixed,
            // so it can be read at any point in the transition.
            const rect = button.getBoundingClientRect();
            const frame = dialog.getBoundingClientRect();
            const originX = frame.left + frame.width / 2;
            const originY = frame.top;
            const current = Number(getComputedStyle(dialog).scale) || 1;
            const ratio = styles.recedeScale / current;
            return new DOMRect(
              originX + (rect.left - originX) * ratio,
              originY + (rect.top - originY) * ratio,
              rect.width * ratio,
              rect.height * ratio,
            );
          },
        },
      }),
      [parentItemRef, size],
    );

    if (!item || !(open || presence)) {
      return null;
    }

    return (
      <>
        <PopoverAnchor virtualRef={anchorRef} />
        <PopoverContent
          align={align}
          alignOffset={item.subOptionsInputVisible ? -46 : -4}
          aria-labelledby={clsx(parentItemRef.current?.id, labelId)}
          {...listMinWidth({}, className)}
          maxH="lg"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            parentInputRef.current?.focus();
          }}
          onEscapeKeyDown={(event) => {
            // In the dialog, Escape closes only the actions.
            if (size === "lg") {
              event.preventDefault();
              setOpen(false);
              return;
            }
            setRootMenuOpen(false);
          }}
          onPointerDown={(event) => {
            if (event.defaultPrevented) {
              return;
            }

            if (
              event.target instanceof Element &&
              (event.target.closest('[role="option"]') ||
                inputRef.current?.contains(event.target))
            ) {
              event.stopPropagation();
              return;
            }

            event.preventDefault();
            inputRef.current?.focus();
          }}
          onPointerEnter={() => {
            if (item.subOptionsInputVisible) {
              inputRef.current?.focus();
            }
          }}
          onPointerLeave={(event) => {
            if (item.subOptionsInputVisible) {
              parentInputRef.current?.focus();
              event.stopPropagation();
            }
          }}
          p="4"
          ref={ref}
          side={side}
          // In the dialog the card covers the row's … (size sm, 24px) on
          // whichever side it opens.
          sideOffset={size === "lg" ? -24 : 0}
          {...props}
        >
          <VisuallyHidden asChild>
            <h2 id={labelId}>{messages["Submenu"]}</h2>
          </VisuallyHidden>
          <Command
            enabled
            inputValue={inputValue}
            key={itemKey}
            onHover={(item, pointer) => {
              if (!pointer) {
                setFocusVisible(true);
              }
              setSubMenuOpen(
                pointer &&
                  (typeof item.subOptions === "function" ||
                    !!item.subOptions?.length),
              );
            }}
            onInputValueChange={(inputValue) => {
              if (item.subOptionsInputVisible) {
                setInputValue(inputValue);
                return;
              }

              // Typing searches the parent list, which closes a row's actions.
              if (size === "lg") {
                setOpen(false);
              }
              parentInputRef.current?.focus();
              setParentInputValue(inputValue);
            }}
            onSelect={(item, { dismiss }) => {
              if (
                typeof item.subOptions === "function" ||
                item.subOptions?.length
              ) {
                setSubMenuOpen(true);
              } else {
                onSelect(item, { dismiss });
              }
            }}
            options={options}
          >
            <VisuallyHidden disabled={item.subOptionsInputVisible}>
              <MenuSubInput
                placeholder={messages["Filter..."]}
                ref={inputRef}
              />
            </VisuallyHidden>
            <MenuSubProvider
              contentRef={contentRef}
              inputRef={inputRef}
              itemRef={itemRef}
              open={subMenuOpen}
              setOpen={setSubMenuOpen}
            >
              <MenuListbox onScroll={() => setSubMenuOpen(false)} />
            </MenuSubProvider>
          </Command>
        </PopoverContent>
      </>
    );
  },
);

MenuSubContent.displayName = "@optiaxiom/react/MenuSubContent";
