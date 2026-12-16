"use client";

import type { ComponentPropsWithoutRef } from "react";

import { InlineInput, Text } from "@optiaxiom/react";

export function App({
  multiline = true,
}: Pick<ComponentPropsWithoutRef<typeof InlineInput>, "multiline">) {
  return (
    <Text asChild color="fg.default" w="224">
      <InlineInput label="Task description" multiline={multiline} />
    </Text>
  );
}
