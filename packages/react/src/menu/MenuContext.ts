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
  size: "lg" | "sm";
  triggerRef: RefObject<HTMLButtonElement>;
}>("@optiaxiom/react/Menu");

/**
 * Content `MenuContent` shows between its search input and the list, such as
 * `Spotlight` category tabs.
 */
export const [MenuContentSlotProvider, useMenuContentSlotContext] =
  createContext<{ tabs?: ReactNode }>("@optiaxiom/react/MenuContentSlot", {});
