"use client";

import { type MenuOption, toaster } from "@optiaxiom/react";
import {
  Spotlight,
  SpotlightContent,
  SpotlightTrigger,
} from "@optiaxiom/react/unstable";
import { useMemo, useState } from "react";

const campaigns = [
  { label: "Spring launch", status: "Open" },
  { label: "Summer sale", status: "Closed" },
  { label: "Winter promo", status: "Open" },
];

export function App() {
  const [openOnly, setOpenOnly] = useState(true);

  return (
    <Spotlight
      chips={
        openOnly
          ? [
              {
                key: "status",
                label: "Status: Open",
                onRemove: () => setOpenOnly(false),
              },
            ]
          : []
      }
      options={useMemo<MenuOption[]>(
        () =>
          campaigns
            .filter((campaign) => !openOnly || campaign.status === "Open")
            .map((campaign) => ({
              execute: () => toaster.create(`Opened ${campaign.label}`),
              label: campaign.label,
            })),
        [openOnly],
      )}
    >
      <SpotlightTrigger onClick={() => setOpenOnly(true)}>
        Search
      </SpotlightTrigger>
      <SpotlightContent />
    </Spotlight>
  );
}
