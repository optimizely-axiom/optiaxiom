import type { RefObject } from "react";

import { createContext } from "@radix-ui/react-context";

export const [HoverCardAnchorContextProvider, useHoverCardAnchorContext] =
  createContext<{
    anchorRef?: RefObject<HTMLElement>;
  }>("@optiaxiom/react/HoverCardAnchorContext", {});
