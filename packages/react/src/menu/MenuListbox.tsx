import { IconEllipsisStroke } from "@optiaxiom/icons/IconEllipsisStroke";
import { type ComponentPropsWithoutRef, forwardRef } from "react";

import { Box } from "../box";
import { CommandListbox } from "../command";
import { type CommandOption, useCommandContext } from "../command/internals";
import { Icon } from "../icon";
import { ListboxLabel, ListboxSeparator } from "../listbox";
import { shouldShowGroup, shouldShowSeparator } from "../listbox/utils";
import { Popover } from "../popover";
import { MenuCheckboxItem } from "./MenuCheckboxItem";
import { hasItemActions, useMenuContext } from "./MenuContext";
import { MenuItem } from "./MenuItem";
import { MenuRadioItem } from "./MenuRadioItem";
import { MenuSubContent } from "./MenuSubContent";
import { useMenuSubContext } from "./MenuSubContext";
import { MenuSubTrigger } from "./MenuSubTrigger";
import { MenuSwitchItem } from "./MenuSwitchItem";

export type MenuListboxProps = ComponentPropsWithoutRef<typeof CommandListbox>;

export const MenuListbox = forwardRef<HTMLDivElement, MenuListboxProps>(
  ({ children, ...props }, ref) => {
    const { highlightedItem, inputValue } = useCommandContext(
      "@optiaxiom/react/MenuListbox",
    );
    const { size } = useMenuContext("@optiaxiom/react/MenuListbox");
    const { itemRef, open, setOpen } = useMenuSubContext(
      "@optiaxiom/react/MenuListbox",
    );

    return (
      <>
        <CommandListbox mask ref={ref} {...props}>
          {children ??
            ((
              item: CommandOption,
              index: number,
              prevItem: CommandOption | undefined,
            ) => {
              const Comp =
                typeof item.subOptions === "function" || item.subOptions?.length
                  ? size === "sm"
                    ? MenuSubTrigger
                    : MenuItem
                  : item.selected !== undefined
                    ? item.multi
                      ? MenuCheckboxItem
                      : item.switch
                        ? MenuSwitchItem
                        : MenuRadioItem
                    : MenuItem;
              const group = item.group;
              return (
                <>
                  {shouldShowSeparator(group, prevItem) && <ListboxSeparator />}
                  {shouldShowGroup(group, prevItem) && (
                    <ListboxLabel>{group.label}</ListboxLabel>
                  )}
                  {hasItemActions(item, size) ? (
                    <MenuItem
                      addonAfter={
                        // Shown on the highlighted row only, which follows the
                        // pointer. Not a button and hidden from screen readers:
                        // anything focusable inside an option is
                        // nested-interactive. Alt+Enter is the keyboard path.
                        item === highlightedItem && (
                          <Box
                            alignItems="center"
                            aria-hidden
                            color="fg.secondary"
                            cursor="pointer"
                            data-row-actions=""
                            display="flex"
                            justifyContent="center"
                            onClick={(event) => {
                              event.preventDefault();
                              event.stopPropagation();
                              setOpen(true);
                            }}
                            rounded="sm"
                            size="sm"
                          >
                            <Icon asChild>
                              <IconEllipsisStroke />
                            </Icon>
                          </Box>
                        )
                      }
                      aria-keyshortcuts="Alt+Enter"
                      index={index}
                      item={item}
                      ref={(element) => {
                        if (element && item === highlightedItem) {
                          itemRef.current = element;
                        }
                      }}
                    />
                  ) : (
                    <Comp index={index} item={item} />
                  )}
                </>
              );
            })}
        </CommandListbox>
        {((!inputValue && size === "sm") ||
          hasItemActions(highlightedItem, size)) && (
          // Actions are modal: the rows behind them ignore the pointer, and a
          // click outside only closes the actions.
          <Popover
            modal={size === "lg"}
            // Not in the small menu: focus moves between the parent input and
            // the submenu there, which a non-modal popover reads as leaving.
            onOpenChange={size === "lg" ? setOpen : undefined}
            open={open}
          >
            <MenuSubContent />
          </Popover>
        )}
      </>
    );
  },
);

MenuListbox.displayName = "@optiaxiom/react/MenuListbox";
