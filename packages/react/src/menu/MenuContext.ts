"use client";

import type {
  ComponentPropsWithoutRef,
  Dispatch,
  ReactNode,
  RefObject,
  SetStateAction,
} from "react";

import { createContext } from "@radix-ui/react-context";

import type { Command } from "../command";
import type { CommandOption } from "../command/internals";
import type { MenuChip } from "./Menu";

export const [MenuProvider, useMenuContext] = createContext<{
  actionKey: null | string;
  activeItemStack: CommandOption[];
  chips: MenuChip[] | undefined;
  defaultInputValue: string | undefined;
  focusVisible: boolean;
  inputRef: RefObject<HTMLInputElement>;
  inputVisible: boolean;
  onSelect: NonNullable<ComponentPropsWithoutRef<typeof Command>["onSelect"]>;
  open?: boolean | undefined;
  /**
   * Whether the input shows chips and the open level as breadcrumbs: on the
   * dialog, when tabs are declared or chips are set.
   */
  palette: boolean;
  placeholder: string | undefined;
  previewId: string;
  setActionKey: Dispatch<SetStateAction<null | string>>;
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
  tabsAddon: ReactNode;
  /**
   * Whether the tabs show: some are declared, and no sub-menu replaced the
   * list with its sub-options.
   */
  tabsVisible: boolean;
  triggerRef: RefObject<HTMLButtonElement>;
}>("@optiaxiom/react/Menu");
