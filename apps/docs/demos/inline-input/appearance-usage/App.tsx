import { Heading, InlineInput } from "@optiaxiom/react";

export function App() {
  return (
    <Heading
      asChild
      bg="bg.secondary"
      color="fg.default"
      level="4"
      px="12"
      py="8"
      rounded="md"
      w="224"
    >
      <InlineInput label="Task title" />
    </Heading>
  );
}
