import type { ReactNode } from "react";

import { DialogFooter } from "../dialog";
import { useDateInputContext } from "./DateInputContext";

export type DateInputFooterProps = {
  children: ReactNode;
};

export function DateInputFooter({ children }: DateInputFooterProps) {
  const { popover } = useDateInputContext("@optiaxiom/react/DateInputFooter");

  return popover ? <>{children}</> : <DialogFooter>{children}</DialogFooter>;
}

DateInputFooter.displayName = "@optiaxiom/react/DateInputFooter";
