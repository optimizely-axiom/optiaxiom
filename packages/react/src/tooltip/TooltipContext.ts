"use client";

import type { RefObject } from "react";

import { createContext } from "@radix-ui/react-context";

export const [TooltipProvider, useTooltipContext] = createContext<{
  /**
   * Whether a `TooltipAnchor` positions the content, so the trigger doesn't.
   */
  hasCustomAnchor: boolean;
  onCustomAnchorAdd: () => void;
  onCustomAnchorRemove: () => void;
  open: boolean | undefined;
  setOpen: (open: boolean) => void;
  triggerRef: RefObject<HTMLButtonElement>;
}>("@optiaxiom/react/Tooltip");
