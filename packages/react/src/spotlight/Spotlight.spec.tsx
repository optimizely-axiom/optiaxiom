import { type ComponentPropsWithoutRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { render, screen } from "../../vitest.rtl";
import { Spotlight } from "./Spotlight";
import { SpotlightContent } from "./SpotlightContent";

describe("Spotlight component", () => {
  const categories = {
    pages: { label: "Pages" },
    people: { label: "People" },
  };

  function setup(
    overrides: Partial<ComponentPropsWithoutRef<typeof Spotlight>> = {},
  ) {
    return render(
      <Spotlight
        defaultOpen
        options={[
          { category: categories.pages, label: "Home" },
          { category: categories.pages, label: "Settings" },
          { category: categories.people, label: "Ada Lovelace" },
        ]}
        {...overrides}
      >
        <SpotlightContent />
      </Spotlight>,
    );
  }

  it("should show only the options of the picked category", async () => {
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

  it("should switch categories with the arrow keys from the edge of the text", async () => {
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

  it("should run the first option of the new category on Enter", async () => {
    const execute = vi.fn();
    const { user } = setup({
      options: [
        { category: categories.pages, execute, label: "Home" },
        { category: categories.pages, label: "Settings" },
        { category: categories.people, label: "Ada Lovelace" },
      ],
    });

    await user.click(await screen.findByRole("combobox"));
    await user.keyboard("{ArrowDown}{ArrowDown}{ArrowRight}{Enter}");

    expect(execute).toHaveBeenCalledTimes(1);
  });

  it("should describe the arrow keys on the search input", async () => {
    setup();

    expect(await screen.findByRole("combobox")).toHaveAccessibleDescription(
      "Left and Right arrows switch categories.",
    );
  });
});
