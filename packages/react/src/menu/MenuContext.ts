"use client";

import type {
  ComponentPropsWithoutRef,
  Dispatch,
  RefObject,
  SetStateAction,
} from "react";

import { createContext } from "@radix-ui/react-context";

import type { Command } from "../command";
import type { CommandOption } from "../command/internals";

export const [MenuProvider, useMenuContext] = createContext<{
  activeItemStack: CommandOption[];
  focusVisible: boolean;
  inputRef: RefObject<HTMLInputElement>;
  inputVisible: boolean;
  onSelect: NonNullable<ComponentPropsWithoutRef<typeof Command>["onSelect"]>;
  open?: boolean | undefined;
  placeholder: string | undefined;
  setActiveItemStack: Dispatch<SetStateAction<CommandOption[]>>;
  setFocusVisible: Dispatch<SetStateAction<boolean>>;
  setOpen: (open: boolean) => void;
  setTab: (tab: null | string) => void;
  size: "lg" | "sm";
  /**
   * Label of the tab that narrows the options, or `null` for "All".
   */
  tab: null | string;
  tabs: string[];
  /**
   * Whether the tabs show: some are declared, and no sub-menu replaced the
   * list with its sub-options.
   */
  tabsVisible: boolean;
  triggerRef: RefObject<HTMLButtonElement>;
}>("@optiaxiom/react/Menu");

/**
 * Whether a row shows its sub-options as actions beside it. In the dialog, a
 * row that runs or links somewhere keeps doing that on Enter, so its
 * sub-options open as actions instead of a sub-menu.
 */
export function hasItemActions(
  item: CommandOption | undefined,
  size: ReturnType<typeof useMenuContext>["size"],
) {
  return (
    size === "lg" &&
    !!item &&
    !!(item.execute || item.href) &&
    (typeof item.subOptions === "function" || !!item.subOptions?.length)
  );
}
