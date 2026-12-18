import { useControllableState } from "@radix-ui/react-use-controllable-state";
import { type ComponentPropsWithoutRef, useMemo, useState } from "react";

import type { ExcludeProps, ExtendProps } from "../utils";

import { Menu } from "../menu";
import { type Category, SpotlightProvider } from "./SpotlightContext";

export type SpotlightProps = ExcludeProps<
  ExtendProps<
    ComponentPropsWithoutRef<typeof Menu>,
    {
      /**
       * Turn off the Cmd/Ctrl+K hotkey, such as when another Spotlight on the
       * page owns it.
       */
      disableHotkey?: boolean;
    }
  >,
  "inputVisible" | "size"
>;

/**
 * Command menu for search and application navigation, such as a global
 * search or command palette.
 *
 * Takes the same `options` as `Menu` (groups, `execute`, `href`, `visible`)
 * and always shows the search input. It opens with Cmd/Ctrl+K, and
 * `SpotlightTrigger` renders a search button that opens it too.
 *
 * Give options a `category` to show tabs above the list: an "All" tab, then
 * one tab per category that narrows the list to its options.
 *
 * @category navigation
 * @since 0.5.0
 * @experimental
 */
export function Spotlight({
  children,
  disableHotkey,
  inputValue: inputValueProp,
  onInputValueChange,
  options,
  ...props
}: SpotlightProps) {
  const [inputValue, setInputValue] = useControllableState({
    caller: "@optiaxiom/react/Spotlight",
    defaultProp: "",
    onChange: onInputValueChange,
    prop: inputValueProp,
  });
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);

  const categories = useMemo(() => {
    const byLabel = new Map<string, Category>();
    for (const option of options) {
      if (option.category && !byLabel.has(option.category.label)) {
        byLabel.set(option.category.label, option.category);
      }
    }
    /**
     * Keeps the active tab while results filtered by the typed text have none
     * of its options left, so the list shows that category's empty state.
     * With no text typed, a category without options falls back to "All".
     */
    if (activeCategory && inputValue && !byLabel.has(activeCategory.label)) {
      byLabel.set(activeCategory.label, activeCategory);
    }
    return [...byLabel.values()].sort(
      (a, b) => (b.priority ?? 0) - (a.priority ?? 0),
    );
  }, [activeCategory, inputValue, options]);
  const category =
    activeCategory &&
    categories.some(({ label }) => label === activeCategory.label)
      ? activeCategory.label
      : null;

  return (
    <Menu
      inputValue={inputValue}
      inputVisible="always"
      onInputValueChange={setInputValue}
      options={useMemo(
        () =>
          category === null
            ? options
            : options.filter((option) => option.category?.label === category),
        [category, options],
      )}
      size="lg"
      {...props}
    >
      <SpotlightProvider
        categories={categories}
        category={category}
        disableHotkey={disableHotkey}
        setCategory={setActiveCategory}
      >
        {children}
      </SpotlightProvider>
    </Menu>
  );
}

Spotlight.displayName = "@optiaxiom/react/Spotlight";
