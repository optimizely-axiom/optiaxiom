"use client";

import type { ComponentPropsWithoutRef } from "react";

import { InlineInput, Text } from "@optiaxiom/react";

export function App({
  disabled = true,
}: Pick<ComponentPropsWithoutRef<typeof InlineInput>, "disabled">) {
  return (
    <Text asChild color="fg.default" w="224">
      <InlineInput
        defaultValue="Sample task title"
        disabled={disabled}
        label="Task title"
      />
    </Text>
  );
}
