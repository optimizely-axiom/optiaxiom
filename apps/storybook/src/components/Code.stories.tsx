import type { Meta, StoryObj } from "@storybook/react-vite";

import { Alert, Code, Group, Heading, Link, Text } from "@optiaxiom/react";

export default {
  args: {
    children: "defaultValue",
  },
  component: Code,
} as Meta<typeof Code>;

type Story = StoryObj<typeof Code>;

export const Basic: Story = {};

export const InText: Story = {
  render: (args) => (
    <Text maxW="sm">
      Use the <Code {...args}>value</Code> and <Code {...args} /> props to
      toggle between controlled and uncontrolled usage.
    </Text>
  ),
};

export const InHeading: Story = {
  render: (args) => (
    <Heading level="2">
      The <Code {...args} /> prop
    </Heading>
  ),
};

export const InLink: Story = {
  render: (args) => (
    <Text>
      See the{" "}
      <Link href="#">
        <Code {...args}>TabsTrigger</Code>
      </Link>{" "}
      reference.
    </Text>
  ),
};

export const InAlert: Story = {
  render: (args) => (
    <Group flexDirection="column" gap="8">
      {(
        [
          "neutral",
          "information",
          "success",
          "warning",
          "danger",
          "opal",
        ] as const
      ).map((intent) => (
        <Alert intent={intent} key={intent}>
          <Text>
            Pass <Code {...args} /> to set the initial tab.
          </Text>
        </Alert>
      ))}
    </Group>
  ),
};
