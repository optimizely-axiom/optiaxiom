import { IconArrowUpRightFromSquare } from "@optiaxiom/icons/IconArrowUpRightFromSquare";
import { IconEllipsisStroke } from "@optiaxiom/icons/IconEllipsisStroke";
import { type ComponentPropsWithoutRef, forwardRef } from "react";

import { Button } from "../button";
import { CommandItem } from "../command";
import { resolveItemProperty, useCommandContext } from "../command/internals";
import { Kbd } from "../kbd";
import { ListboxItem } from "../listbox";
import { useMessages } from "../locale";
import { useMenuContext } from "./MenuContext";

export type MenuItemProps = ComponentPropsWithoutRef<typeof CommandItem> &
  ComponentPropsWithoutRef<typeof ListboxItem>;

export const MenuItem = forwardRef<HTMLDivElement, MenuItemProps>(
  ({ addonAfter, children, ...props }, ref) => {
    const Comp = props.item.href ? "a" : "div";
    const { highlightedItem, inputValue } = useCommandContext(
      "@optiaxiom/react/MenuItem",
    );
    const messages = useMessages();
    const { focusVisible, previewId, setActionKey } = useMenuContext(
      "@optiaxiom/react/MenuItem",
    );

    return (
      <CommandItem asChild ref={ref} {...props}>
        <ListboxItem
          addonAfter={
            props.item.href && props.item.external ? (
              <IconArrowUpRightFromSquare />
            ) : (
              (addonAfter ??
              (props.item.shortcut ? (
                <Kbd>{props.item.shortcut}</Kbd>
              ) : props.item.actions?.length ? (
                <Button
                  appearance="subtle"
                  aria-hidden="true"
                  aria-label={messages["Show actions"]}
                  asChild
                  icon={<IconEllipsisStroke />}
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    setActionKey(
                      props.item.key ??
                        resolveItemProperty(props.item.label, { inputValue }),
                    );
                  }}
                  onPointerDown={(event) => event.preventDefault()}
                  size="sm"
                >
                  <span />
                </Button>
              ) : undefined))
            )
          }
          addonBefore={resolveItemProperty(props.item.addon, { inputValue })}
          aria-describedby={
            props.item.preview && highlightedItem === props.item
              ? previewId
              : undefined
          }
          asChild
          data-focus-visible={
            focusVisible && highlightedItem === props.item ? "" : undefined
          }
          description={resolveItemProperty(props.item.description, {
            inputValue,
          })}
          intent={props.item.intent}
        >
          <Comp
            {...(props.item.href && { href: props.item.href })}
            {...(props.item.href &&
              props.item.external && {
                rel: "noopener noreferrer",
                target: "_blank",
              })}
          >
            {children}
          </Comp>
        </ListboxItem>
      </CommandItem>
    );
  },
);

MenuItem.displayName = "@optiaxiom/react/MenuItem";
