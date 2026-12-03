"use client";

import {
  Button,
  Card,
  CardAction,
  CardHeader,
  CardImage,
  CardPreview,
  CardRadio,
  Grid,
  Group,
  RadioGroup,
} from "@optiaxiom/react";
import { useState } from "react";

const covers = [
  {
    label: "Country road",
    src: "https://picsum.photos/seed/coast/640/427",
    value: "road",
  },
  {
    label: "Old town",
    src: "https://picsum.photos/seed/forest/640/427",
    value: "town",
  },
  {
    label: "Lake pier",
    src: "https://picsum.photos/seed/mountain/640/427",
    value: "pier",
  },
];

export function App() {
  const [value, setValue] = useState("");

  return (
    <Group alignItems="start" flexDirection="column" gap="16" w="full">
      <RadioGroup asChild name="cover" onValueChange={setValue} value={value}>
        <Grid gridTemplateColumns={["1", "3"]} w="full">
          {covers.map((cover) => (
            <Card key={cover.value}>
              <CardPreview
                addonTopLeft={
                  <CardAction visible={value ? "always" : "if-needed"}>
                    <CardRadio value={cover.value} />
                  </CardAction>
                }
              >
                <CardImage alt="" src={cover.src} />
              </CardPreview>
              <CardHeader>{cover.label}</CardHeader>
            </Card>
          ))}
        </Grid>
      </RadioGroup>
      <Button disabled={!value} onClick={() => setValue("")}>
        Clear selection
      </Button>
    </Group>
  );
}
