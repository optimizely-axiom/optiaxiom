import type { Meta, StoryObj } from "@storybook/react-vite";

import { Kbd, type MenuOption, toaster } from "@optiaxiom/react";
import {
  Spotlight,
  SpotlightContent,
  SpotlightTrigger,
} from "@optiaxiom/react/unstable";
import { useState } from "react";
import { expect, screen, userEvent, waitFor } from "storybook/test";

export default {
  args: {
    defaultOpen: true,
  },
  component: Spotlight,
} as Meta<typeof Spotlight>;

type Story = StoryObj<typeof Spotlight>;

const categories = {
  Layout: {
    label: "Layout",
  },
  Sizing: {
    label: "Sizing",
  },
  Typography: {
    label: "Typography",
  },
} satisfies Record<string, MenuOption["group"]>;

const pages = [
  {
    category: categories.Layout,
    description: "Set the element's `gap` CSS property",
    tag: "Numbers",
    title: "Gap",
  },
  {
    category: categories.Layout,
    description: "Set the element's margin on all sides",
    tag: "Numbers",
    title: "Margin",
  },
  {
    category: categories.Typography,
    description: "Set the element's font family",
    tag: "Names",
    title: "Font Family",
  },
  {
    category: categories.Typography,
    description:
      "Set the element's `font-size` and `line-height` CSS properties",
    tag: "Numbers",
    title: "Font Size",
  },
  {
    category: categories.Typography,
    description: "Set the element's text color",
    tag: "Colors",
    title: "Text Color",
  },
  {
    category: categories.Sizing,
    description: "Set the element's height",
    tag: "Numbers",
    title: "Height",
  },
  {
    category: categories.Sizing,
    description: "Set the element's width",
    tag: "Numbers",
    title: "Width",
  },
];

export const Basic: Story = {
  render: function Basic(args) {
    const [items, setItems] = useState(pages);
    const [inputValue, setInputValueState] = useState("");

    const setInputValue = (inputValue: string) => {
      setInputValueState(inputValue);
      setItems(
        pages.filter(
          (page) =>
            !inputValue ||
            (page.description + "\n" + page.title)
              .toLowerCase()
              .includes(inputValue.toLowerCase()),
        ),
      );
    };

    return (
      <Spotlight
        {...args}
        empty={`No results for "${inputValue}"`}
        inputValue={inputValue}
        onInputValueChange={setInputValue}
        options={[
          ...items.map<MenuOption>((item) => ({
            description: item.description,
            execute: () => {
              toaster.create(`Selected "${item.title}"`, { intent: "success" });
            },
            group: item.category,
            label: item.title,
          })),
        ]}
      >
        <SpotlightTrigger
          addonAfter={
            <Kbd ml="auto" modifiers="mod" variant="subtle">
              K
            </Kbd>
          }
          w="224"
        >
          Quick search...
        </SpotlightTrigger>
        <SpotlightContent />
      </Spotlight>
    );
  },
};

export const Tabs: Story = {
  args: {
    // Full height up to the dialog's cap, so switching tabs doesn't resize it.
    children: <SpotlightContent h="full" />,
    options: pages.map((page) => ({
      description: page.description,
      label: page.title,
      tab: page.category.label,
    })),
    tabs: Object.keys(categories),
  },
};

export const IconOnly: Story = {
  args: {
    children: (
      <>
        <SpotlightTrigger aria-label="Quick search" />
        <SpotlightContent />
      </>
    ),
    defaultOpen: false,
    options: pages.map((page) => ({ group: page.category, label: page.title })),
  },
};

export const Breadcrumb: Story = {
  args: {
    children: <SpotlightContent />,
    options: [
      {
        label: "Switch instance",
        subOptions: [
          { description: "app.example.com", label: "Production" },
          { description: "staging.example.com", label: "Staging" },
        ],
        tab: "Layout",
      },
      ...pages.map((page) => ({ label: page.title, tab: page.category.label })),
    ],
    tabs: Object.keys(categories),
  },
  play: async () => {
    await waitFor(() => expect(screen.getByRole("combobox")).toHaveFocus());
    await userEvent.keyboard("{Enter}");
    await expect(
      await screen.findByRole("button", { name: "Switch instance" }),
    ).toBeInTheDocument();
  },
};

export const Chips: Story = {
  args: {
    children: <SpotlightContent />,
    chips: [
      { key: "category", label: "Category: Layout" },
      { key: "tag", label: "Tag: Numbers", onRemove: () => {} },
    ],
    options: pages.map((page) => ({ group: page.category, label: page.title })),
  },
};
