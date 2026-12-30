import type { ComponentPropsWithRef } from "react";

import { Time } from "@optiaxiom/react";

export function App({
  showTime = true,
}: Pick<ComponentPropsWithRef<typeof Time>, "showTime">) {
  return <Time date="2025-01-22T14:30:00Z" showTime={showTime} />;
}
