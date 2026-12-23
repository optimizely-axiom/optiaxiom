import { type ComponentPropsWithoutRef, forwardRef } from "react";

import { useCommandContext } from "../command/internals";
import { Group } from "../group";
import { Kbd } from "../kbd";
import { useMessages } from "../locale";
import { useMenuContext } from "../menu/internals";

export type SpotlightFooterProps = ComponentPropsWithoutRef<typeof Group>;

/**
 * Key hints under the Spotlight list that change with the highlighted
 * option. Pass it to the `footer` prop of `SpotlightContent`. Children show
 * before the built-in hints.
 *
 * @group Spotlight
 */
export const SpotlightFooter = forwardRef<HTMLDivElement, SpotlightFooterProps>(
  ({ children, ...props }, ref) => {
    const messages = useMessages();
    const { activeItemStack, tabsVisible } = useMenuContext(
      "@optiaxiom/react/SpotlightFooter",
    );
    const { highlightedItem } = useCommandContext(
      "@optiaxiom/react/SpotlightFooter",
    );
    const multi = !!highlightedItem?.multi;

    return (
      <Group
        borderColor="border.secondary"
        borderT="1"
        color="fg.secondary"
        flex="none"
        fontSize="sm"
        gap="16"
        justifyContent="end"
        px="16"
        py="8"
        ref={ref}
        {...props}
      >
        {children}
        {tabsVisible && (
          <span>
            <Kbd>←</Kbd> <Kbd>→</Kbd> {messages["change tab"]}
          </span>
        )}
        {!!activeItemStack.length && (
          <span>
            <Kbd>⌫</Kbd> {messages.back}
          </span>
        )}
        {multi && (
          <span>
            <Kbd>{messages.Space}</Kbd> {messages.toggle}
          </span>
        )}
        <span>
          <Kbd>↵</Kbd> {multi ? messages.select : messages.open}
        </span>
        {!!highlightedItem?.actions?.length && (
          <span>
            <Kbd modifiers="alt">↵</Kbd> {messages.actions}
          </span>
        )}
        <span>
          <Kbd>{messages.Esc}</Kbd> {messages.close}
        </span>
      </Group>
    );
  },
);

SpotlightFooter.displayName = "@optiaxiom/react/SpotlightFooter";
