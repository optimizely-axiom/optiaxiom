"use client";

import { type MenuOption, toaster } from "@optiaxiom/react";
import {
  Spotlight,
  SpotlightContent,
  SpotlightTrigger,
} from "@optiaxiom/react/unstable";
import { useMemo } from "react";

export function App() {
  return (
    <Spotlight
      options={useMemo<MenuOption[]>(
        () =>
          ["Spring launch", "Summer sale", "Q3 newsletter"].map((label) => ({
            execute: () => toaster.create(`Opened ${label}`),
            label,
            subOptions: [
              {
                execute: () => toaster.create(`Copied link to ${label}`),
                label: "Copy link",
              },
              {
                execute: () => toaster.create(`Duplicated ${label}`),
                label: "Duplicate",
              },
            ],
          })),
        [],
      )}
    >
      <SpotlightTrigger>Search</SpotlightTrigger>
      <SpotlightContent />
    </Spotlight>
  );
}
