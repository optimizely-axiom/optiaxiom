import { useComposedRefs } from "@radix-ui/react-compose-refs";
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  type ReactNode,
  useEffect,
  useRef,
} from "react";

import type { DialogContent } from "../dialog";
import type { PopoverContent } from "../popover";
import type { ExcludeProps } from "../utils";

import { Button } from "../button";
import { useCommandContext } from "../command/internals";
import { useMessages } from "../locale";
import { Spinner } from "../spinner";
import { VisuallyHidden } from "../visually-hidden";
import { MenuActionPanel } from "./MenuActionPanel";
import { useMenuContext } from "./MenuContext";
import { MenuDialogContent } from "./MenuDialogContent";
import { MenuInput } from "./MenuInput";
import { MenuListbox } from "./MenuListbox";
import { MenuPopoverContent } from "./MenuPopoverContent";
import { MenuPreviewPanel } from "./MenuPreviewPanel";
import { useMenuSubContext } from "./MenuSubContext";
import { MenuTabs } from "./MenuTabs";

export type MenuContentProps = ExcludeProps<
  ComponentPropsWithoutRef<typeof DialogContent> &
    ComponentPropsWithoutRef<typeof PopoverContent>,
  "size"
> & {
  /**
   * Content shown under the list, such as `SpotlightFooter`.
   */
  footer?: ReactNode;
};

/**
 * Menu content rendered in a portal with absolute positioning.
 *
 * Rendered as a popover in larger screens and in a dialog in smaller screens by
 * default.
 *
 * @group Menu
 */
export const MenuContent = forwardRef<HTMLDivElement, MenuContentProps>(
  ({ children, footer, onPointerDown, ...props }, outerRef) => {
    const innerRef = useRef<HTMLDivElement>(null);
    const ref = useComposedRefs(innerRef, outerRef);

    const {
      activeItemStack,
      inputRef,
      inputVisible,
      placeholder,
      setTab,
      size,
      tab,
      tabsVisible,
    } = useMenuContext("@optiaxiom/react/MenuContent");
    const { empty, inputValue, items, loading } = useCommandContext(
      "@optiaxiom/react/MenuContent",
    );
    const messages = useMessages();
    const { setOpen } = useMenuSubContext("@optiaxiom/react/MenuContent");
    const Comp = size === "sm" ? MenuPopoverContent : MenuDialogContent;

    // A long query would bury the tab name, so it is left out.
    const query =
      inputValue && inputValue.length <= 50 ? inputValue.trim() : "";
    const tabEmptyText =
      tabsVisible && tab !== null && !items.length && !loading
        ? query
          ? messages["No results for “{query}” in {tab}."](query, tab)
          : messages["No results in {tab}."](tab)
        : null;

    useEffect(() => {
      innerRef.current?.animate?.(
        [{ scale: 1 }, { scale: 0.97 }, { scale: 1 }],
        {
          duration: 150,
        },
      );
    }, [activeItemStack.length]);

    return (
      <Comp
        onPointerDown={(event) => {
          onPointerDown?.(event);
          if (event.defaultPrevented) {
            return;
          }

          if (
            event.target instanceof Element &&
            (event.target.closest('[role="option"]') ||
              inputRef.current?.contains(event.target))
          ) {
            return;
          }

          event.preventDefault();
          inputRef.current?.focus();
        }}
        overflow="hidden"
        p={size === "sm" ? "4" : "0"}
        ref={ref}
        {...props}
      >
        <VisuallyHidden disabled={inputVisible}>
          <MenuInput
            addonAfter={
              (loading === "both" || loading === "spinner") && (
                <Spinner size="2xs" />
              )
            }
            placeholder={placeholder}
          />
        </VisuallyHidden>
        <MenuTabs emptyText={tabEmptyText} />
        <MenuListbox
          empty={
            empty === undefined && tabEmptyText ? (
              <>
                {tabEmptyText}
                {/* Keyboard users reach "All" with the arrow keys, so the
                    button stays out of the tab order and focus stays in the
                    input. */}
                <Button
                  appearance="subtle"
                  mt="8"
                  onClick={() => setTab(null)}
                  size="sm"
                  tabIndex={-1}
                >
                  {messages["Search all"]}
                </Button>
              </>
            ) : (
              empty
            )
          }
          loading={loading === true ? "both" : loading || undefined}
          onScroll={() => setOpen(false)}
          p={size === "lg" ? "6" : "0"}
        >
          {children}
        </MenuListbox>
        {footer}
        <MenuActionPanel />
        <MenuPreviewPanel />
      </Comp>
    );
  },
);

MenuContent.displayName = "@optiaxiom/react/MenuContent";
