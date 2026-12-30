import { IconChevronRight } from "@optiaxiom/icons/IconChevronRight";
import { IconSearch } from "@optiaxiom/icons/IconSearch";
import { Fragment } from "react";

import { resolveItemProperty, useCommandContext } from "../command/internals";
import { Group } from "../group";
import { Icon } from "../icon";
import { useMessages } from "../locale";
import { Pill } from "../pill";
import { useMenuContext } from "./MenuContext";

export function MenuInputChips() {
  const messages = useMessages();
  const { activeItemStack, chips, setActiveItemStack } = useMenuContext(
    "@optiaxiom/react/MenuInputChips",
  );
  const { inputValue } = useCommandContext("@optiaxiom/react/MenuInputChips");

  return (
    <Group gap="4">
      <IconSearch />
      {activeItemStack.length
        ? activeItemStack.map((item, index) => (
            <Fragment key={index}>
              {index > 0 && (
                <Icon asChild color="fg.secondary" h="12">
                  <IconChevronRight />
                </Icon>
              )}
              <Pill
                onClick={() =>
                  setActiveItemStack((stack) => stack.slice(0, index + 1))
                }
                tabIndex={-1}
              >
                {resolveItemProperty(item.label, { inputValue })}
              </Pill>
            </Fragment>
          ))
        : chips?.map((chip) => (
            <Pill
              aria-label={
                chip.onRemove
                  ? messages["Remove {label}"](chip.label)
                  : undefined
              }
              key={chip.key}
              onClick={chip.onRemove ? undefined : chip.onClick}
              onDismiss={chip.onRemove}
              tabIndex={-1}
            >
              {chip.addon}
              {chip.label}
            </Pill>
          ))}
    </Group>
  );
}

MenuInputChips.displayName = "@optiaxiom/react/MenuInputChips";
