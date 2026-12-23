"use client";

import { type MenuOption, Text, toaster } from "@optiaxiom/react";
import {
  Spotlight,
  SpotlightContent,
  SpotlightTrigger,
} from "@optiaxiom/react/unstable";
import { useMemo } from "react";

const projects = [
  { name: "Atlas", owner: "Dana", tasks: 12 },
  { name: "Beacon", owner: "Sam", tasks: 4 },
  { name: "Comet", owner: "Lee", tasks: 9 },
];

export function App() {
  return (
    <Spotlight
      options={useMemo<MenuOption[]>(
        () =>
          projects.map((project) => ({
            execute: () => toaster.create(`Opened ${project.name}`),
            label: project.name,
            preview: (
              <Text p="16">
                {project.owner} owns {project.name}. It has {project.tasks} open
                tasks.
              </Text>
            ),
          })),
        [],
      )}
    >
      <SpotlightTrigger>Search projects</SpotlightTrigger>
      <SpotlightContent />
    </Spotlight>
  );
}
