"use client";

import { type MenuOption } from "@optiaxiom/react";
import {
  Spotlight,
  SpotlightContent,
  SpotlightTrigger,
} from "@optiaxiom/react/unstable";
import { useMemo } from "react";

const categories = {
  components: { label: "Components" },
  guides: { label: "Guides", priority: 1 },
} satisfies Record<string, MenuOption["category"]>;

export function App() {
  return (
    <Spotlight
      options={useMemo<MenuOption[]>(
        () => [
          {
            category: categories.components,
            href: "../button/",
            label: "Button",
          },
          { category: categories.components, href: "../menu/", label: "Menu" },
          { category: categories.components, href: "../tabs/", label: "Tabs" },
          {
            category: categories.guides,
            href: "../../",
            label: "Getting started",
          },
          { category: categories.guides, href: "../../", label: "Theming" },
        ],
        [],
      )}
    >
      <SpotlightTrigger>Search</SpotlightTrigger>
      <SpotlightContent />
    </Spotlight>
  );
}
