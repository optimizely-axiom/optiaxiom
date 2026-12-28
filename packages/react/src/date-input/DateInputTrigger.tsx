import { type ComponentPropsWithoutRef, forwardRef } from "react";

import { DialogTrigger } from "../dialog";
import { PopoverTrigger } from "../popover";
import { useDateInputContext } from "./DateInputContext";

export type DateInputTriggerProps = ComponentPropsWithoutRef<
  typeof PopoverTrigger
>;

export const DateInputTrigger = forwardRef<
  HTMLButtonElement,
  DateInputTriggerProps
>((props, ref) => {
  const { popover } = useDateInputContext("@optiaxiom/react/DateInputTrigger");
  const Comp = popover ? PopoverTrigger : DialogTrigger;

  return <Comp ref={ref} {...props} />;
});

DateInputTrigger.displayName = "@optiaxiom/react/DateInputTrigger";
