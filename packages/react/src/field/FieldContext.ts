"use client";

import { createContext } from "@radix-ui/react-context";

export const [FieldProvider, useFieldContext] = createContext<{
  countId: string | undefined;
  descriptionId: string | undefined;
  error: boolean;
  inputId: string | undefined;
  labelId: string | undefined;
  messageId: string | undefined;
  onCountChange:
    | ((count: undefined | { length: number; maxLength: number }) => void)
    | undefined;
}>("@optiaxiom/react/Field", {
  countId: undefined,
  descriptionId: undefined,
  error: false,
  inputId: undefined,
  labelId: undefined,
  messageId: undefined,
  onCountChange: undefined,
});
