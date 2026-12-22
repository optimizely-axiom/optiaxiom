import { Field, Input } from "@optiaxiom/react";

export function App() {
  return (
    <Field
      label="Alt text"
      warning="Add alt text so screen readers can describe the image"
    >
      <Input placeholder="Enter alt text..." />
    </Field>
  );
}
