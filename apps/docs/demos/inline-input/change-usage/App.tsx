"use client";

import { Group, InlineInput, Text } from "@optiaxiom/react";
import { useState } from "react";

export function App() {
  const [value, setValue] = useState("");

  return (
    <Group color="fg.default" flexDirection="column" gap="16">
      <Text asChild w="224">
        <InlineInput label="Task title" onValueChange={setValue} />
      </Text>
      <Text>
        Typed: <strong>{value}</strong>
      </Text>
    </Group>
  );
}
