import { useControllableState } from "@radix-ui/react-use-controllable-state";
import {
  type ComponentPropsWithoutRef,
  type ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import type { ExcludeProps, ExtendProps } from "../utils";

import { Command } from "../command";
import { type CommandOption, resolveItemProperty } from "../command/internals";
import { Dialog } from "../dialog";
import { useResponsiveMatches } from "../hooks";
import { useMessages } from "../locale";
import { MenuProvider } from "./MenuContext";
import { MenuPopover } from "./MenuPopover";
import { MenuSubProvider } from "./MenuSubContext";
import { useMenuSurface } from "./useMenuSurface";

export type MenuChip = {
  /**
   * Images or icons to show before the chip label.
   */
  addon?: ReactNode;
  key: string;
  label: string;
  /**
   * Handler that is called when the chip is clicked.
   */
  onClick?: () => void;
  /**
   * Handler that is called when the chip is removed by a click or Backspace.
   */
  onRemove?: () => void;
};

export type MenuOption = CommandOption;

export type MenuProps = ExcludeProps<
  ExtendProps<
    ComponentPropsWithoutRef<typeof Command>,
    {
      children: ReactNode;
      /**
       * Chips shown before the search text, such as applied filters.
       * Backspace in an empty input removes the last chip.
       */
      chips?: MenuChip[];
      /**
       * The initial open state in uncontrolled mode.
       */
      defaultOpen?: boolean;
      /**
       * The initial tab in uncontrolled mode, or `null` for "All".
       */
      defaultTab?: null | string;
      /**
       * Whether to always show the input or only if there are selectable options and/or when user starts to type.
       */
      inputVisible?: "always" | "if-needed";
      /**
       * Handler that is called when the open state changes.
       */
      onOpenChange?: (open: boolean) => void;
      /**
       * Handler that is called when the user picks a tab, with `null` for
       * "All".
       */
      onTabChange?: (tab: null | string) => void;
      /**
       * The open state in controlled mode.
       *
       * A controlled menu doesn't close when an item is picked: close it from
       * the item's `execute` when its `dismiss` argument is true. This lets an
       * item keep the menu open, such as while an async create finishes.
       */
      open?: boolean;
      /**
       * The placeholder for the search input. The default is translated for
       * the `AxiomProvider` locale.
       *
       * @default Filter...
       */
      placeholder?: string;
      /**
       * Whether to show a small popover or a dialog on screens at least as wide as the `sm` breakpoint. Defaults to popover. Narrower screens always show a dialog.
       */
      size?: "lg" | "sm";
      /**
       * The tab in controlled mode, or `null` for "All".
       *
       * Control it to load the results of the picked tab yourself, such as
       * from a server that searches one type at a time.
       */
      tab?: null | string;
      /**
       * Labels of the tabs to show above the list, after an "All" tab. Picking
       * a tab narrows the list to the options whose `tab` matches its label.
       */
      tabs?: string[];
    }
  >,
  "enabled" | "onHover" | "onSelect"
>;

/**
 * Dropdown menu for actions, multi-select, and complex interactions.
 * Supports a search input that filters options as the user types
 * (autocomplete), options that create a new item from the typed text,
 * checkbox/radio items, nested sub-menus, links, and action handlers via
 * `execute`.
 *
 * Must be used with MenuTrigger and MenuContent sub-components. MenuTrigger
 * automatically renders a button with chevron icon, or use MenuTrigger asChild
 * with custom buttons like EllipsisMenuButton for overflow menus.
 *
 * Use Menu when: action menus (edit/delete/archive), multi-select dropdowns,
 * filterable lists, nested menus, items with links/navigation, or view filters
 * that apply immediately (e.g. on a list page).
 *
 * Use Select instead when: you need a simple single-select form input
 * with `value`/`onChange` and form submission support.
 *
 * Note: Menu is not a form control - it has no `value`/`onChange` and does
 * not integrate with `Field`. For a single-select form field, use Select
 * (which does not support filtering). There is currently no built-in
 * combobox (a filterable single-select form input).
 *
 * @category overlay
 * @group Menu
 * @since 1.6.0
 */
export function Menu({
  children,
  chips,
  defaultOpen = false,
  defaultTab,
  inputValue: inputValueProp,
  inputVisible: inputVisibleProp,
  onInputValueChange,
  onOpenChange,
  onTabChange,
  open: openProp,
  options: optionsProp,
  placeholder,
  size: sizeProp,
  tab: tabProp,
  tabs = [],
  ...props
}: MenuProps) {
  const messages = useMessages();
  const size = useResponsiveMatches({
    base: "lg",
    sm: sizeProp ?? "sm",
  });
  const Comp = size === "sm" ? MenuPopover : Dialog;

  const track = useMenuSurface();

  const [open, setOpen] = useControllableState({
    caller: "@optiaxiom/react/Menu",
    defaultProp: defaultOpen,
    onChange: onOpenChange,
    prop: openProp,
  });
  const [inputValue, setInputValue] = useControllableState({
    caller: "@optiaxiom/react/Menu",
    defaultProp: "",
    onChange: onInputValueChange,
    prop: inputValueProp,
  });

  const [activeItemStack, setActiveItemStack] = useState<CommandOption[]>([]);
  const [tab, setTab] = useControllableState({
    caller: "@optiaxiom/react/Menu",
    defaultProp: defaultTab ?? null,
    onChange: onTabChange,
    prop: tabProp,
  });
  const palette = size === "lg" && (tabs.length > 0 || !!chips);

  const [subMenuOpen, setSubMenuOpen] = useState(false);
  useEffect(() => {
    if (inputValue && size === "sm") {
      setSubMenuOpen(false);
    }
  }, [inputValue, size]);
  useEffect(() => {
    if (size === "sm") {
      if (!open) {
        setSubMenuOpen(false);
      }
    } else {
      if (open) {
        setActiveItemStack((activeItemStack) =>
          activeItemStack.length ? [] : activeItemStack,
        );
      }
    }
  }, [open, size]);

  const contentRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const tabOptions = useMemo(
    () =>
      tab === null
        ? optionsProp
        : optionsProp.filter((option) => option.tab === tab),
    [optionsProp, tab],
  );
  const options = useMemo(
    () =>
      size === "sm"
        ? tabOptions.map((option) => ({
            ...option,
            label: option.subOptions
              ? resolveItemProperty(option.label, { inputValue }).replace(
                  "…",
                  "",
                )
              : resolveItemProperty(option.label, { inputValue }),
          }))
        : activeItemStack.length
          ? activeItemStack.reduce((result, stackItem) => {
              const stackKey =
                stackItem.key ??
                resolveItemProperty(stackItem.label, { inputValue });
              for (const resultItem of result) {
                const resultKey =
                  resultItem.key ??
                  resolveItemProperty(resultItem.label, { inputValue });
                if (resultKey === stackKey) {
                  return (
                    resolveItemProperty(resultItem.subOptions, {
                      inputValue,
                    }) ?? []
                  );
                }
              }
              throw new Error(`Could not find item: ${stackKey}`);
            }, tabOptions)
          : tabOptions,
    [activeItemStack, tabOptions, inputValue, size],
  );

  const hasSelectableItem = useMemo(
    () =>
      options.filter((item) => item.selected !== undefined).length >
        options.length / 2 && options.length >= 10,
    [options],
  );
  const inputDefaultVisibleRef = useRef(hasSelectableItem);
  inputDefaultVisibleRef.current =
    inputVisibleProp === "always" ? true : hasSelectableItem || false;
  const [inputVisible, setInputVisible] = useState(
    inputDefaultVisibleRef.current,
  );
  const [focusVisible, setFocusVisible] = useState(false);
  useEffect(() => {
    if (inputValue) {
      setInputVisible(true);
    }
  }, [inputValue]);
  useEffect(() => {
    if (open) {
      setInputVisible(inputDefaultVisibleRef.current);
    } else {
      setFocusVisible(false);
    }
  }, [open]);
  useEffect(() => {
    if (size === "lg") {
      setInputVisible(inputDefaultVisibleRef.current);
    }
  }, [activeItemStack, size]);

  return (
    <Comp onOpenChange={setOpen} open={open}>
      <MenuProvider
        activeItemStack={activeItemStack}
        chips={chips}
        focusVisible={focusVisible}
        inputRef={inputRef}
        inputVisible={inputVisible}
        onSelect={(item, { dismiss }) => {
          track(item);
          item.execute?.({ dismiss, inputValue });

          if (typeof openProp === "undefined" && dismiss) {
            setOpen(false);
          }
        }}
        open={open}
        palette={palette}
        placeholder={
          activeItemStack.length && !palette
            ? resolveItemProperty(
                activeItemStack[activeItemStack.length - 1].label,
                { inputValue },
              )
            : (placeholder ?? messages["Filter..."])
        }
        setActiveItemStack={setActiveItemStack}
        setFocusVisible={setFocusVisible}
        setOpen={setOpen}
        setTab={setTab}
        size={size}
        tab={tab}
        tabs={tabs}
        tabsVisible={tabs.length > 0 && activeItemStack.length === 0}
        triggerRef={triggerRef}
      >
        <Command
          enabled={open ? activeItemStack.length + 1 : false}
          inputValue={inputValue}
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
          onInputValueChange={setInputValue}
          onSelect={(item, { dismiss }) => {
            if (
              typeof item.subOptions === "function" ||
              item.subOptions?.length
            ) {
              if (size === "lg") {
                setActiveItemStack((stack) => [...(stack ?? []), item]);
              } else {
                setSubMenuOpen(true);
              }
            } else {
              // Track surface interaction
              track(item);
              item.execute?.({ dismiss, inputValue });

              if (typeof openProp === "undefined" && dismiss) {
                setOpen(false);
              }
            }
          }}
          options={options}
          {...props}
        >
          <MenuSubProvider
            contentRef={contentRef}
            inputRef={inputRef}
            itemRef={itemRef}
            open={subMenuOpen}
            setOpen={setSubMenuOpen}
          >
            {children}
          </MenuSubProvider>
        </Command>
      </MenuProvider>
    </Comp>
  );
}

Menu.displayName = "@optiaxiom/react/Menu";
