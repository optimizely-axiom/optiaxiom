"use client";

import type { ComponentPropsWithRef } from "react";

import { Avatar } from "@optiaxiom/react";

export function App({
  presence = "online",
}: Pick<ComponentPropsWithRef<typeof Avatar>, "presence">) {
  return (
    <Avatar
      name="John Snow"
      presence={presence}
      src="https://i.pravatar.cc/150?img=7"
    />
  );
}
