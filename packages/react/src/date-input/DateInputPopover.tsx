import type { ComponentPropsWithoutRef } from "react";

import { Dialog } from "../dialog";
import { Popover } from "../popover";
import { useDateInputContext } from "./DateInputContext";

export type DateInputPopoverProps = Pick<
  ComponentPropsWithoutRef<typeof Popover>,
  "children" | "onOpenChange" | "open"
>;

export function DateInputPopover(props: DateInputPopoverProps) {
  const { popover } = useDateInputContext("@optiaxiom/react/DateInputPopover");
  const Comp = popover ? Popover : Dialog;

  return <Comp {...props} />;
}

DateInputPopover.displayName = "@optiaxiom/react/DateInputPopover";
