import { InlineInput, Text } from "@optiaxiom/react";

export function App() {
  return (
    <Text asChild color="fg.default" w="224">
      <InlineInput label="Task title" placeholder="Enter a task title..." />
    </Text>
  );
}
