import type { ReactNode } from "react";

import { Box } from "../box";
import { PopoverAnchor } from "../popover";
import { useDateInputContext } from "./DateInputContext";

export type DateInputAnchorProps = {
  children: ReactNode;
};

/**
 * What the popover opens next to. The dialog has nothing to anchor, so it
 * gets a plain element that keeps the same layout.
 */
export function DateInputAnchor({ children }: DateInputAnchorProps) {
  const { popover } = useDateInputContext("@optiaxiom/react/DateInputAnchor");
  const Comp = popover ? PopoverAnchor : Box;

  return <Comp>{children}</Comp>;
}

DateInputAnchor.displayName = "@optiaxiom/react/DateInputAnchor";
