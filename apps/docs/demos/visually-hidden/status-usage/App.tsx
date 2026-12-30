"use client";

import { Button, VisuallyHidden } from "@optiaxiom/react";
import { useState } from "react";

export function App() {
  const [status, setStatus] = useState("");

  return (
    <>
      <Button onClick={() => setStatus("Changes saved")}>Save</Button>
      <VisuallyHidden role="status">{status}</VisuallyHidden>
    </>
  );
}
