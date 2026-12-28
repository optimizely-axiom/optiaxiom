import type { ReactNode } from "react";

import { DialogBody } from "../dialog";
import { useDateInputContext } from "./DateInputContext";

export type DateInputBodyProps = {
  children: ReactNode;
};

export function DateInputBody({ children }: DateInputBodyProps) {
  const { popover } = useDateInputContext("@optiaxiom/react/DateInputBody");

  return popover ? (
    <>{children}</>
  ) : (
    <DialogBody alignItems="center">{children}</DialogBody>
  );
}

DateInputBody.displayName = "@optiaxiom/react/DateInputBody";
