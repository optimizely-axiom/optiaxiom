import { Field, Input } from "@optiaxiom/react";

export function App() {
  return (
    <Field label="Slug" success="This URL is available">
      <Input defaultValue="spring-launch" />
    </Field>
  );
}
