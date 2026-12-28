import { type ComponentPropsWithoutRef, forwardRef } from "react";

import type { ExcludeProps } from "../utils";

import { DialogContent } from "../dialog";
import { PopoverContent } from "../popover";
import { useDateInputContext } from "./DateInputContext";

export type DateInputContentProps = ExcludeProps<
  ComponentPropsWithoutRef<typeof DialogContent> &
    ComponentPropsWithoutRef<typeof PopoverContent>,
  "size"
>;

export const DateInputContent = forwardRef<
  HTMLDivElement,
  DateInputContentProps
>((props, ref) => {
  const { popover } = useDateInputContext("@optiaxiom/react/DateInputContent");

  return popover ? (
    <PopoverContent gap="8" ref={ref} {...props} />
  ) : (
    // Sized to the calendar.
    <DialogContent ref={ref} size="sm" w="fit" {...props} />
  );
});

DateInputContent.displayName = "@optiaxiom/react/DateInputContent";
