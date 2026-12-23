"use client";

import { Range } from "@optiaxiom/react";

export function App({ disabled = true }: { disabled?: boolean }) {
  return <Range defaultValue={30} disabled={disabled} w="384" />;
}
