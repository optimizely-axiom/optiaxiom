"use client";

import { type MenuOption, toaster } from "@optiaxiom/react";
import {
  Spotlight,
  SpotlightContent,
  SpotlightTrigger,
} from "@optiaxiom/react/unstable";
import { useMemo } from "react";

const projects = ["Atlas", "Beacon", "Comet"];

export function App() {
  return (
    <Spotlight
      options={useMemo<MenuOption[]>(
        () =>
          projects.map((name) => ({
            actions: [
              {
                execute: () => toaster.create(`Copied a link to ${name}`),
                label: "Copy link",
              },
              {
                execute: () => toaster.create(`Renamed ${name}`),
                label: "Rename",
              },
            ],
            execute: () => toaster.create(`Opened ${name}`),
            label: name,
          })),
        [],
      )}
    >
      <SpotlightTrigger>Search projects</SpotlightTrigger>
      <SpotlightContent />
    </Spotlight>
  );
}
