import { useCommandContext } from "../command/internals";
import { Group } from "../group";
import { Kbd } from "../kbd";
import { useMessages } from "../locale";
import { hasItemActions, useMenuContext } from "./MenuContext";

export function MenuFooter() {
  const messages = useMessages();
  const { size, tabsVisible } = useMenuContext("@optiaxiom/react/MenuFooter");
  const { highlightedItem, items } = useCommandContext(
    "@optiaxiom/react/MenuFooter",
  );

  if (
    size !== "lg" ||
    !(tabsVisible || items.some((item) => hasItemActions(item, size)))
  ) {
    return null;
  }

  return (
    /**
     * Visual only: screen readers get the same keys from the search input's
     * description and the rows' `aria-keyshortcuts`, which don't change under
     * them as the highlight moves. Hidden on phone widths, where Menu is also
     * "lg" but there is rarely a keyboard.
     */
    <Group
      aria-hidden
      borderColor="border.secondary"
      borderT="1"
      color="fg.tertiary"
      display={["none", "flex"]}
      fontSize="sm"
      gap="16"
      justifyContent="end"
      px="16"
      py="8"
    >
      {hasItemActions(highlightedItem, size) && (
        <Group gap="6">
          <Kbd modifiers="alt" variant="subtle">
            ↵
          </Kbd>
          {messages["Actions"]}
        </Group>
      )}
      {tabsVisible && (
        <Group gap="6">
          <Kbd variant="subtle">←→</Kbd>
          {messages["Change type"]}
        </Group>
      )}
      <Group gap="6">
        <Kbd variant="subtle">{messages["Esc"]}</Kbd>
        {messages["Close"]}
      </Group>
    </Group>
  );
}

MenuFooter.displayName = "@optiaxiom/react/MenuFooter";
