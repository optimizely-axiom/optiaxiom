import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  AxiomProvider,
  Button,
  DateInput,
  Field,
  Group,
  Text,
} from "@optiaxiom/react";
import { useState } from "react";
import { expect, screen, userEvent, waitFor, within } from "storybook/test";

export default {
  args: {
    "aria-label": "Label",
  },
  component: DateInput,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/qs72V79n1s9wYOcZ1TzBwM/Components-V2?node-id=5743-27573",
    },
  },
} as Meta<typeof DateInput>;

type Story = StoryObj<typeof DateInput>;

export const Basic: Story = {};

export const WithLabel: Story = {
  args: {
    "aria-label": undefined,
  },
  decorators: (Story) => (
    <Field label="Label">
      <Story />
    </Field>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(
      await canvas.findByRole("img", { name: "Show date picker" }),
    );
    (await screen.findByText("15")).click();
    const date = new Date();
    const field = canvas.getByRole("group", { name: "Label" });
    const segment = (name: string) =>
      within(field).getByRole("spinbutton", { name });
    await expect(segment("month")).toHaveValue(
      (date.getMonth() + 1).toString().padStart(2, "0"),
    );
    await expect(segment("day")).toHaveValue("15");
    await expect(segment("year")).toHaveValue(date.getFullYear().toString());

    await userEvent.click(segment("day"));
    await userEvent.click(await screen.findByRole("button", { name: "Clear" }));
    await expect(segment("day")).toHaveValue("");
  },
};

export const DefaultValue: Story = {
  args: {
    defaultValue: "2025-01-22",
  },
};

export const Controlled: Story = {
  render: function Sample(args) {
    const [value, setValue] = useState("");

    return (
      <Group flexDirection="column" gap="12" w="224">
        <DateInput
          {...args}
          onChange={(event) => {
            setValue(event.target.value);
          }}
          value={value}
        />
        <Text fontSize="md">Current value: {value}</Text>
        <Button
          alignSelf="start"
          disabled={!value}
          onClick={() => setValue("")}
        >
          Clear
        </Button>
      </Group>
    );
  },
};

export const MinMaxDates: Story = {
  args: {
    defaultValue: "2025-01-22",
    max: "2025-01-28",
    min: "2025-01-07",
  },
  play: async ({ canvas }) => {
    await userEvent.click(
      await canvas.findByRole("img", { name: "Show date picker" }),
    );
    await waitFor(
      async () =>
        await expect(await screen.findByText("January 2025")).toBeVisible(),
    );
  },
};

export const OutOfRange: Story = {
  args: {
    defaultValue: "2200-01-22",
  },
};

export const Disabled: Story = {
  args: {
    defaultValue: "2025-01-22",
    disabled: true,
  },
};

export const ReadOnly: Story = {
  args: {
    defaultValue: "2025-01-22",
    readOnly: true,
  },
  play: async ({ canvas }) => {
    await userEvent.click(
      await canvas.findByRole("img", { name: "Show date picker" }),
    );
    await expect(screen.queryByText("January 2025")).not.toBeInTheDocument();
  },
};

export const Required: Story = {
  args: {
    defaultValue: "2025-01-22",
    required: true,
  },
  play: async ({ canvas }) => {
    await userEvent.click(
      await canvas.findByRole("img", { name: "Show date picker" }),
    );
    await waitFor(
      async () =>
        await expect(await screen.findByText("January 2025")).toBeVisible(),
    );
  },
};

export const LocaleCalendar: Story = {
  args: {
    defaultValue: "2025-01-22T10:10",
    step: "300",
    type: "datetime-local",
  },
  parameters: {
    useAxiomProvider: false,
  },
  play: async ({ canvas }) => {
    await userEvent.click(
      await canvas.findByRole("img", { name: "Show date picker" }),
    );
    await waitFor(
      async () =>
        await expect(await screen.findByText("يناير ٢٠٢٥")).toBeVisible(),
    );
  },
  render: (args) => (
    <AxiomProvider locale="ar-EG">
      <DateInput {...args} />
    </AxiomProvider>
  ),
};

export const WithTime: Story = {
  args: {
    defaultValue: "2025-01-22T10:10",
    step: "300",
    type: "datetime-local",
  },
  play: async ({ canvas }) => {
    await userEvent.click(
      await canvas.findByRole("img", { name: "Show date picker" }),
    );
    await waitFor(
      async () =>
        await expect(
          await screen.findByRole("button", { name: "Done" }),
        ).toBeVisible(),
    );
  },
};

export const WithTimePlaceholder: Story = {
  args: {
    placeholder: "10:10",
    type: "datetime-local",
  },
  play: async ({ canvas }) => {
    await userEvent.click(
      await canvas.findByRole("img", { name: "Show date picker" }),
    );
    await userEvent.click(await screen.findByRole("status"));
    await userEvent.click(
      await screen.findByRole("button", { name: "Go to the previous year" }),
    );
    await waitFor(
      async () =>
        await expect(
          await screen.findByRole("button", { name: "Done" }),
        ).toBeVisible(),
    );
  },
};

export const LocaleInput: Story = {
  args: {
    defaultValue: "2026-12-07T00:00",
    type: "datetime-local",
  },
  parameters: {
    useAxiomProvider: false,
  },
  render: (args) => (
    <Group flexDirection="column" gap="16" w="224">
      {["en-US", "en-GB", "de-DE", "ja-JP"].map((locale) => (
        <AxiomProvider key={locale} locale={locale}>
          <Field label={locale}>
            <DateInput {...args} aria-label={undefined} />
          </Field>
        </AxiomProvider>
      ))}
    </Group>
  ),
};
