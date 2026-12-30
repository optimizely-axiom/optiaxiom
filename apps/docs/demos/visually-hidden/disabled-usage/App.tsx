import type { ComponentPropsWithRef } from "react";

import { Button, VisuallyHidden } from "@optiaxiom/react";

export function App({
  disabled = true,
}: Pick<ComponentPropsWithRef<typeof VisuallyHidden>, "disabled">) {
  return (
    <Button>
      Delete <VisuallyHidden disabled={disabled}>invoice INV001</VisuallyHidden>
    </Button>
  );
}
