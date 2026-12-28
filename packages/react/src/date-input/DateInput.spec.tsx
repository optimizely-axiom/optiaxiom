import { describe, expect, it, vi } from "vitest";

import { render, screen, within } from "../../vitest.rtl";
import { Field } from "../field";
import { DateInput } from "./DateInput";

describe("DateInput component", () => {
  function setup() {
    const onSubmit = vi.fn();

    return {
      ...render(
        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit(Object.fromEntries(new FormData(event.currentTarget)));
          }}
        >
          <Field label="Due date">
            <DateInput name="due" placeholder="2025-01-01" />
          </Field>
          <button type="submit">Save</button>
        </form>,
      ),
      onSubmit,
    };
  }

  it("should submit the typed date with its form", async () => {
    const { onSubmit, user } = setup();

    const field = screen.getByRole("group", { name: "Due date" });
    await user.click(within(field).getByRole("spinbutton", { name: "month" }));
    await user.keyboard("01152025");
    await user.click(screen.getByRole("button", { name: "Save" }));

    expect(onSubmit).toHaveBeenCalledWith({ due: "2025-01-15" });
  });

  it("should fill in the date picked from the calendar", async () => {
    const { user } = setup();

    await user.click(screen.getByRole("img", { name: "Show date picker" }));
    await user.click(
      await screen.findByRole("button", { name: /January 15th, 2025/ }),
    );

    const field = screen.getByRole("group", { name: "Due date" });
    expect(
      within(field).getByRole("spinbutton", { name: "month" }),
    ).toHaveValue("01");
    expect(within(field).getByRole("spinbutton", { name: "day" })).toHaveValue(
      "15",
    );
    expect(within(field).getByRole("spinbutton", { name: "year" })).toHaveValue(
      "2025",
    );
  });
});
