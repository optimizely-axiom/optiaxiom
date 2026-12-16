"use client";

import { createContext } from "@radix-ui/react-context";

import type { CommandOption } from "../command/internals";

export type Category = NonNullable<CommandOption["category"]>;

export const [SpotlightProvider, useSpotlightContext] = createContext<{
  categories: Category[];
  /**
   * Label of the active category tab, or `null` for the "All" tab.
   */
  category: null | string;
  disableHotkey?: boolean;
  setCategory: (category: Category | null) => void;
}>("@optiaxiom/react/Spotlight");
