"use client";

import { type MenuOption } from "@optiaxiom/react";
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
        () => [
          { href: "../../", label: "Getting started", tab: "Guides" },
          { href: "../../", label: "Theming", tab: "Guides" },
          { href: "../button/", label: "Button", tab: "Components" },
          { href: "../menu/", label: "Menu", tab: "Components" },
          { href: "../tabs/", label: "Tabs", tab: "Components" },
        ],
        [],
      )}
      tabs={["Guides", "Components"]}
    >
      <SpotlightTrigger>Search</SpotlightTrigger>
      <SpotlightContent />
    </Spotlight>
  );
}
