import { type ComponentPropsWithoutRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { render, screen } from "../../vitest.rtl";
import { Spotlight } from "./Spotlight";
import { SpotlightContent } from "./SpotlightContent";

describe("Spotlight component", () => {
  function setup(
    overrides: Partial<ComponentPropsWithoutRef<typeof Spotlight>> = {},
  ) {
    return render(
      <Spotlight
        defaultOpen
        options={[
          { label: "Home", tab: "Pages" },
          { label: "Settings", tab: "Pages" },
          { label: "Ada Lovelace", tab: "People" },
        ]}
        tabs={["Pages", "People"]}
        {...overrides}
      >
        <SpotlightContent />
      </Spotlight>,
    );
  }

  it("should show only the options of the picked tab", async () => {
    const { user } = setup();

    await user.click(await screen.findByRole("tab", { name: "People" }));

    expect(screen.getByRole("tab", { name: "People" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(
      screen.getAllByRole("option").map((option) => option.textContent),
    ).toEqual(["Ada Lovelace"]);
    expect(screen.getByRole("combobox")).toHaveFocus();
  });

  it("should switch tabs with the arrow keys from the edge of the text", async () => {
    const { user } = setup();

    await user.click(await screen.findByRole("combobox"));
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Pages" })).toHaveAttribute(
      "aria-selected",
      "true",
    );

    await user.keyboard("se{ArrowLeft}{ArrowLeft}");
    expect(screen.getByRole("tab", { name: "Pages" })).toHaveAttribute(
      "aria-selected",
      "true",
    );

    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("tab", { name: "All" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  it("should run the first option of the new tab on Enter", async () => {
    const execute = vi.fn();
    const { user } = setup({
      options: [
        { execute, label: "Home", tab: "Pages" },
        { label: "Settings", tab: "Pages" },
        { label: "Ada Lovelace", tab: "People" },
      ],
    });

    await user.click(await screen.findByRole("combobox"));
    await user.keyboard("{ArrowDown}{ArrowDown}{ArrowRight}{Enter}");

    expect(execute).toHaveBeenCalledTimes(1);
  });

  it("should keep a picked tab that has no options and offer to search all", async () => {
    const { user } = setup({
      options: [{ label: "Home", tab: "Pages" }],
    });

    await user.click(await screen.findByRole("tab", { name: "People" }));

    expect(screen.getByRole("tab", { name: "People" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByText("No results in People.")).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { hidden: true, name: "Search all" }),
    );

    expect(screen.getByRole("tab", { name: "All" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(
      screen.getAllByRole("option").map((option) => option.textContent),
    ).toEqual(["Home"]);
  });

  it("should load the options of the picked tab when controlled", async () => {
    function App() {
      const [tab, setTab] = useState<null | string>(null);
      return (
        <Spotlight
          defaultOpen
          onTabChange={setTab}
          options={
            tab === "People"
              ? [{ label: "Ada Lovelace", tab: "People" }]
              : [{ label: "Home", tab: "Pages" }]
          }
          tab={tab}
          tabs={["Pages", "People"]}
        >
          <SpotlightContent />
        </Spotlight>
      );
    }
    const { user } = render(<App />);

    await user.click(await screen.findByRole("tab", { name: "People" }));

    expect(
      screen.getAllByRole("option").map((option) => option.textContent),
    ).toEqual(["Ada Lovelace"]);
  });

  it("should describe the arrow keys on the search input", async () => {
    setup();

    expect(await screen.findByRole("combobox")).toHaveAccessibleDescription(
      "Left and Right arrows switch tabs.",
    );
  });

  it("should run a row that has actions on Enter", async () => {
    const execute = vi.fn();
    const { user } = setup({
      options: [
        {
          execute,
          label: "Spring launch",
          subOptions: [{ label: "Copy link" }],
        },
      ],
      tabs: undefined,
    });

    await user.click(await screen.findByRole("combobox"));
    await user.keyboard("{ArrowDown}{Enter}");

    expect(execute).toHaveBeenCalledTimes(1);
  });

  it("should open the actions of a row beside it with Alt+Enter", async () => {
    const execute = vi.fn();
    const { user } = setup({
      options: [
        {
          execute: () => {},
          label: "Spring launch",
          subOptions: [{ execute, label: "Copy link" }],
        },
      ],
      tabs: undefined,
    });

    await user.click(await screen.findByRole("combobox"));
    await user.keyboard("{ArrowDown}{Alt>}{Enter}{/Alt}");
    const action = await screen.findByRole("option", { name: "Copy link" });
    expect(
      screen.getByRole("option", { hidden: true, name: "Spring launch" }),
    ).toBeInTheDocument();

    await user.click(action);
    expect(execute).toHaveBeenCalledTimes(1);
  });

  it("should keep a row that has actions in the search results", async () => {
    const { user } = setup({
      options: [
        {
          execute: () => {},
          label: "Margin",
          subOptions: [{ label: "Copy link" }],
        },
      ],
      tabs: undefined,
    });

    await user.type(await screen.findByRole("combobox"), "mar");

    expect(
      screen.getAllByRole("option").map((option) => option.textContent),
    ).toEqual(["Margin"]);
  });

  it("should close only the actions on Escape", async () => {
    const { user } = setup({
      options: [
        {
          execute: () => {},
          label: "Spring launch",
          subOptions: [{ label: "Copy link" }],
        },
      ],
      tabs: undefined,
    });

    await user.click(await screen.findByRole("combobox"));
    await user.keyboard("{ArrowDown}{Alt>}{Enter}{/Alt}");
    expect(
      await screen.findByRole("option", { name: "Copy link" }),
    ).toBeInTheDocument();

    await user.keyboard("{Escape}");

    expect(
      screen.queryByRole("option", { name: "Copy link" }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("combobox")).toBeInTheDocument();
  });

  it("should describe the actions shortcut on the search input and its rows", async () => {
    setup({
      options: [
        {
          execute: () => {},
          label: "Spring launch",
          subOptions: [{ label: "Copy link" }],
        },
      ],
      tabs: undefined,
    });

    expect(await screen.findByRole("combobox")).toHaveAccessibleDescription(
      "Alt+Enter shows more actions.",
    );
    expect(
      screen.getByRole("option", { name: "Spring launch" }),
    ).toHaveAttribute("aria-keyshortcuts", "Alt+Enter");
  });
});
