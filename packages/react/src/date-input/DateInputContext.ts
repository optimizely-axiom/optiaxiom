"use client";

import { createContext } from "@radix-ui/react-context";

export const [DateInputProvider, useDateInputContext] = createContext<{
  /**
   * Whether the calendar opens in a popover, or in a dialog on small screens.
   * Read once by `DateInput`, so every part picks the same side in a render.
   */
  popover: boolean;
}>("@optiaxiom/react/DateInput");
