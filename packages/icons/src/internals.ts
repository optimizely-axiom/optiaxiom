"use client";

import { createContext } from "react";

/**
 * Sets `filled` for every icon rendered inside it. An icon's own `filled` prop
 * wins. For `@optiaxiom/react`; not part of the public icons API.
 */
export const FillContext = createContext<{
  filled?: boolean;
}>({});
