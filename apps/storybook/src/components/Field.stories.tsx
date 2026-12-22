import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconCalendarDays } from "@optiaxiom/icons";
import {
  Box,
  Button,
  Field,
  Group,
  Input,
  Text,
  Textarea,
} from "@optiaxiom/react";
import { SurfaceProvider } from "@optiaxiom/react/unstable";
import { useState } from "react";
import { action } from "storybook/actions";
import { expect, userEvent } from "storybook/test";

export default {
  args: {
    children: "input",
    label: "Label",
  },
  argTypes: {
    children: {
      control: { type: "select" },
      mapping: {
        input: <Input placeholder="Enter text..." w="224" />,
        textarea: <Textarea placeholder="Enter text..." w="224" />,
      },
      options: ["input", "textarea"],
    },
  },
  component: Field,
} as Meta<typeof Field>;

type Story = StoryObj<typeof Field>;

export const Basic: Story = {};

export const sizes: Story = {
  render: () => (
    <Group flexDirection="column" gap="16">
      <Field label="Label">
        <Input placeholder="Enter text..." w="224" />
      </Field>
      <Field label="Label">
        <Input placeholder="Enter text..." size="lg" w="224" />
      </Field>
    </Group>
  ),
};

export const Required: Story = {
  args: {
    children: (
      <Input
        addonBefore={<IconCalendarDays />}
        placeholder="Enter date..."
        w="224"
      />
    ),
    required: true,
  },
};

export const Disabled: Story = {
  args: {
    children: <Input disabled placeholder="Enter text..." w="224" />,
  },
};

export const Description: Story = {
  args: {
    description: "Form note",
  },
};

export const Error: Story = {
  args: {
    error: "Required field",
  },
};

export const ErrorNoMessage: Story = {
  args: {
    error: true,
  },
};

export const Warning: Story = {
  args: {
    warning: "Add alt text so screen readers can describe the image",
  },
};

export const Success: Story = {
  args: {
    success: "This URL is available",
  },
};

export const DescriptionAndError: Story = {
  args: {
    ...Description.args,
    ...Error.args,
  },
};

export const Info: Story = {
  args: {
    info: "This is an important input",
  },
  decorators: (Story) => (
    <Box bg="bg.page" p="12">
      <Story />
    </Box>
  ),
};

export const RequiredAndInfo: Story = {
  args: {
    ...Info.args,
    ...Required.args,
  },
};

export const WithTextarea: Story = {
  args: {
    children: "textarea",
    info: "This is an important textarea",
    label: "Label",
    required: true,
  },
};

export const MaxLength: Story = {
  args: {
    children: <Textarea maxLength={20} placeholder="Enter text..." />,
    description: "Shown on the card",
    showCount: true,
    w: "224",
  },
  play: async ({ canvas }) => {
    const textarea = canvas.getByRole("textbox");
    await expect(textarea).toHaveAccessibleDescription(
      "Shown on the card 0 of 20 characters",
    );

    await userEvent.type(textarea, "A".repeat(25));
    await expect(textarea).toHaveValue("A".repeat(20));
    await expect(canvas.getByRole("status")).toHaveTextContent(
      "Character limit reached",
    );
  },
};

export const MaxLengthControlled: Story = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Clear" }));
    await expect(canvas.getByRole("textbox")).toHaveAccessibleDescription(
      "0 of 30 characters",
    );
  },
  render: function MaxLengthControlled(args) {
    const [value, setValue] = useState("Quarterly launch plan");

    return (
      <Group alignItems="end" gap="8">
        <Field {...args} label="Title" showCount w="224">
          <Input maxLength={30} onValueChange={setValue} value={value} />
        </Field>
        <Button onClick={() => setValue("")}>Clear</Button>
      </Group>
    );
  },
};

export const MaxLengthFormReset: Story = {
  play: async ({ canvas }) => {
    const textarea = canvas.getByRole("textbox");
    await userEvent.type(textarea, "Draft");
    await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
    await expect(textarea).toHaveAccessibleDescription("0 of 20 characters");
  },
  render: (args) => (
    <Group asChild flexDirection="column" gap="8">
      <form>
        <Field {...args} label="Note" showCount w="224">
          <Textarea maxLength={20} />
        </Field>
        <Button type="reset">Reset</Button>
      </form>
    </Group>
  ),
};

export const WithMessageSuggestion: Story = {
  render: function WithMessageSuggestion() {
    const [value, setValue] = useState("");
    const defaultSuggestions = [
      {
        createdAt: new Date().toISOString(),
        id: "sug-1",
        page: "product<storybook>/page<demo>",
        surface: "property<email>",
        text: "We recommend using your work email for better integration with your organization.",
        tool: {
          name: "useWorkEmail",
          parameters: { emailType: "work" },
        },
        type: "message" as const,
      },
    ];
    const [suggestions, setSuggestions] = useState(defaultSuggestions);

    return (
      <SurfaceProvider
        accept={(suggestionId: string) => {
          action("accept")(suggestionId);
          setSuggestions((prev) => prev.filter((s) => s.id !== suggestionId));
        }}
        executeTool={action("execute")}
        metadata={{}}
        name="email"
        pageViewId=""
        path="product<storybook>/page<demo>/resource<form>/property<email>"
        reject={(suggestionId: string) => {
          action("reject")(suggestionId);
          setSuggestions((prev) => prev.filter((s) => s.id !== suggestionId));
        }}
        suggestionAlert={{ register: () => () => {}, registered: true }}
        suggestionPopover={{ register: () => () => {}, registered: false }}
        suggestions={suggestions}
        track={action("track")}
        type="property"
      >
        <Group alignItems="start" flexDirection="column" gap="16">
          <Field label="Email">
            <Input
              onValueChange={setValue}
              placeholder="Enter email"
              value={value}
            />
          </Field>

          <Group gap="8">
            <Text fontSize="sm">Value: {value || "(empty)"}</Text>
            <Text fontSize="sm">Suggestions: {suggestions.length}</Text>
          </Group>

          <Button
            disabled={suggestions.length > 0}
            onClick={() => setSuggestions(defaultSuggestions)}
            size="sm"
          >
            Reset Suggestion
          </Button>
        </Group>
      </SurfaceProvider>
    );
  },
};
