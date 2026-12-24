import { type ComponentPropsWithoutRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { act, render, screen, waitFor } from "../../vitest.rtl";
import { Spotlight } from "./Spotlight";
import { SpotlightContent } from "./SpotlightContent";
import { SpotlightFooter } from "./SpotlightFooter";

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

  it("should remove the last chip with Backspace", async () => {
    const onRemove = vi.fn();
    const { user } = setup({
      chips: [
        { key: "owner", label: "Owner: Me" },
        { key: "status", label: "Status: Open", onRemove },
      ],
    });

    await screen.findByRole("combobox");
    await user.keyboard("{Backspace}");
    expect(onRemove).toHaveBeenCalledTimes(1);

    await user.click(
      screen.getByRole("button", { name: "Remove Status: Open" }),
    );
    expect(onRemove).toHaveBeenCalledTimes(2);
  });

  it("should show the open level as a breadcrumb", async () => {
    const { user } = setup({
      options: [
        {
          label: "Switch instance",
          subOptions: [{ execute: vi.fn(), label: "Production" }],
          tab: "Pages",
        },
      ],
    });

    await screen.findByRole("combobox");
    await user.keyboard("{Enter}");
    expect(
      await screen.findByRole("button", { name: "Switch instance" }),
    ).toBeVisible();
    expect(
      screen.getByRole("combobox", { name: "Switch instance" }),
    ).toHaveFocus();

    await user.keyboard("{Backspace}");
    await waitFor(() =>
      expect(
        screen.queryByRole("button", { name: "Switch instance" }),
      ).not.toBeInTheDocument(),
    );
    expect(
      screen.getByRole("option", { name: "Switch instance" }),
    ).toBeVisible();
  });

  it("should report and follow a controlled path", async () => {
    const onPathChange = vi.fn();
    const options = [
      {
        key: "instances",
        label: "Switch instance",
        subOptions: [{ execute: vi.fn(), label: "Production" }],
      },
    ];
    const { rerender, user } = setup({ onPathChange, options, path: [] });

    await screen.findByRole("combobox");
    await user.keyboard("{Enter}");
    expect(onPathChange).toHaveBeenLastCalledWith(["instances"]);

    rerender(
      <Spotlight defaultOpen options={options} path={["instances"]}>
        <SpotlightContent />
      </Spotlight>,
    );
    expect(
      await screen.findByRole("option", { name: "Production" }),
    ).toBeVisible();
  });

  it("should open a level with a controlled path", async () => {
    function App() {
      const [path, setPath] = useState<string[]>([]);

      return (
        <Spotlight
          defaultOpen
          onPathChange={setPath}
          options={[
            {
              key: "instances",
              label: "Switch instance",
              subOptions: [{ execute: vi.fn(), label: "Production" }],
            },
          ]}
          path={path}
        >
          <SpotlightContent />
        </Spotlight>
      );
    }
    const { user } = render(<App />);

    await screen.findByRole("combobox");
    await user.keyboard("{Enter}");
    expect(
      await screen.findByRole("option", { name: "Production" }),
    ).toBeVisible();
  });

  it("should keep a parent row in the results when it does not flatten", async () => {
    const { user } = setup({
      defaultInputValue: "inst",
      options: [
        {
          flattenInSearch: false,
          label: "Switch instance",
          subOptions: [{ execute: vi.fn(), label: "Production" }],
        },
      ],
    });

    expect(await screen.findByRole("combobox")).toHaveValue("inst");
    expect(
      screen.getByRole("option", { name: "Switch instance" }),
    ).toBeVisible();
    expect(
      screen.queryByRole("option", { name: "Production" }),
    ).not.toBeInTheDocument();

    await user.keyboard("{Enter}");
    expect(
      await screen.findByRole("option", { name: "Production" }),
    ).toBeVisible();
    expect(screen.getByRole("combobox")).toHaveValue("");
  });

  describe("actions", () => {
    function setupActions() {
      const copy = vi.fn();
      const rename = vi.fn();
      return {
        copy,
        rename,
        ...setup({
          options: [
            {
              actions: [
                { execute: copy, label: "Copy link" },
                { execute: rename, label: "Rename" },
              ],
              execute: vi.fn(),
              label: "Spring launch",
            },
          ],
        }),
      };
    }

    it("should open the actions panel with Alt+Enter and run an action by number", async () => {
      const { rename, user } = setupActions();

      await screen.findByRole("combobox");
      await user.keyboard("{Alt>}{Enter}{/Alt}");
      const panel = await screen.findByRole("dialog", {
        name: "Actions for Spring launch",
      });
      expect(panel).toHaveTextContent("Copy link");
      await waitFor(() =>
        expect(
          screen.getByRole("combobox", { name: "Actions for Spring launch" }),
        ).toHaveFocus(),
      );

      await user.keyboard("2");
      expect(rename).toHaveBeenCalledTimes(1);
    });

    it("should close the panel and send typed text to the search input", async () => {
      const { user } = setupActions();

      await screen.findByRole("combobox");
      await user.keyboard("{Alt>}{Enter}{/Alt}");
      await screen.findByRole("dialog", { name: "Actions for Spring launch" });
      await user.keyboard("s");

      await waitFor(() =>
        expect(
          screen.queryByRole("dialog", { name: "Actions for Spring launch" }),
        ).not.toBeInTheDocument(),
      );
      const input = screen.getByRole("combobox");
      expect(input).toHaveValue("s");
      expect(input).toHaveFocus();
    });

    it("should close the panel with ArrowLeft", async () => {
      const { user } = setupActions();

      await screen.findByRole("combobox");
      await user.keyboard("{Alt>}{Enter}{/Alt}");
      await screen.findByRole("dialog", { name: "Actions for Spring launch" });
      await user.keyboard("{ArrowLeft}");

      await waitFor(() =>
        expect(
          screen.queryByRole("dialog", { name: "Actions for Spring launch" }),
        ).not.toBeInTheDocument(),
      );
      expect(screen.getByRole("combobox")).toHaveFocus();
    });
  });

  it("should show key hints for the highlighted option", async () => {
    const { user } = render(
      <Spotlight
        defaultOpen
        options={[
          { actions: [{ label: "Copy link" }], label: "Home", tab: "Pages" },
          { label: "Settings", tab: "Pages" },
        ]}
        tabs={["Pages"]}
      >
        <SpotlightContent footer={<SpotlightFooter>Hint</SpotlightFooter>} />
      </Spotlight>,
    );

    await screen.findByRole("combobox");
    expect(screen.getByText("Hint")).toBeVisible();
    expect(screen.getByText("change tab")).toBeVisible();
    expect(screen.getByText("actions")).toBeVisible();

    await user.keyboard("{ArrowDown}");
    expect(screen.queryByText("actions")).not.toBeInTheDocument();
  });

  it("should keep focus in the search input when the tabs addon is pressed", async () => {
    const onClick = vi.fn();
    const { user } = setup({
      tabsAddon: <button onClick={onClick}>Filter</button>,
    });

    const input = await screen.findByRole("combobox");
    await user.click(screen.getByRole("button", { name: "Filter" }));

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(input).toHaveFocus();
  });

  describe("preview", () => {
    function setupPreview() {
      return setup({
        options: [
          {
            actions: [{ execute: vi.fn(), label: "Copy link" }],
            execute: vi.fn(),
            label: "Launch deck",
            preview: <p>18 pages</p>,
          },
          { execute: vi.fn(), label: "Brand guide", preview: <p>Article</p> },
          { execute: vi.fn(), label: "Settings" },
        ],
      });
    }

    it("should preview the highlighted option without taking focus", async () => {
      const { user } = setupPreview();

      expect(screen.queryByRole("region")).not.toBeInTheDocument();
      const preview = await screen.findByRole("region", {
        name: "Preview of Launch deck",
      });
      expect(preview).toHaveTextContent("18 pages");
      expect(screen.getByRole("combobox")).toHaveFocus();
      expect(
        screen.getByRole("option", { name: /Launch deck/ }),
      ).toHaveAttribute("aria-describedby", preview.id);

      await user.keyboard("{ArrowDown}");
      expect(
        await screen.findByRole("region", { name: "Preview of Brand guide" }),
      ).toHaveTextContent("Article");
      expect(screen.getByRole("combobox")).toHaveFocus();
    });

    it("should hide the preview for options without one", async () => {
      const { user } = setupPreview();

      await screen.findByRole("region", { name: "Preview of Launch deck" });
      await user.keyboard("{ArrowDown}{ArrowDown}");

      await waitFor(() =>
        expect(screen.queryByRole("region")).not.toBeInTheDocument(),
      );
    });

    it("should hide the preview while the actions panel is open", async () => {
      const { user } = setupPreview();

      await screen.findByRole("region", { name: "Preview of Launch deck" });
      await user.keyboard("{Alt>}{Enter}{/Alt}");

      await waitFor(() =>
        expect(screen.queryByRole("region")).not.toBeInTheDocument(),
      );
    });

    it("should hide the preview when the window has no room for it", async () => {
      const width = window.innerWidth;
      window.innerWidth = 300;
      try {
        setupPreview();
        await act(() => vi.advanceTimersByTimeAsync(700));
        expect(screen.getAllByRole("option")).toHaveLength(3);
        expect(screen.queryByRole("region")).not.toBeInTheDocument();
      } finally {
        window.innerWidth = width;
      }
    });
  });
});
