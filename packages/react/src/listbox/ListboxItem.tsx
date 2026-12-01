import { useId } from "@radix-ui/react-id";
import { createSlot } from "@radix-ui/react-slot";
import { type ElementType, forwardRef, type ReactNode } from "react";

import { Box, type BoxProps } from "../box";
import { Group } from "../group";
import { Icon } from "../icon";
import { Text } from "../text";
import {
  decorateChildren,
  type ExtendProps,
  fallbackSpan,
  isHoverSupported,
} from "../utils";

import * as styles from "./ListboxItem.css";

const Slot = createSlot("@optiaxiom/react/ListboxItem");

export type ListboxItemProps<
  T extends ElementType = "div",
  P = unknown,
> = BoxProps<
  T,
  ExtendProps<
    styles.ItemVariants & {
      /**
       * Display content inside the item after `children`.
       */
      addonAfter?: ReactNode;
      /**
       * Display content inside the item before `children`.
       */
      addonBefore?: ReactNode;
      /**
       * Add secondary text after the primary label.
       */
      description?: ReactNode;
      /**
       * Display an icon before the item content.
       */
      icon?: ReactNode;
    },
    P
  >
>;

/**
 * @group Listbox
 */
export const ListboxItem = forwardRef<HTMLDivElement, ListboxItemProps>(
  (
    {
      addonAfter,
      addonBefore,
      asChild,
      children,
      className,
      description,
      icon,
      intent = "neutral",
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "div";

    const labelId = useId();
    const descriptionId = useId();

    return (
      <Group
        aria-labelledby={labelId}
        asChild
        ref={ref}
        {...styles.item({ intent }, className)}
        {...props}
        /**
         * Merged rather than overridden: a wrapping Tooltip passes its own
         * `aria-describedby`, which would otherwise hide the description.
         */
        aria-describedby={
          [description ? descriptionId : undefined, props["aria-describedby"]]
            .filter(Boolean)
            .join(" ") || undefined
        }
        {...(!isHoverSupported && {
          "data-highlighted": undefined,
        })}
      >
        <Comp>
          {decorateChildren({ asChild, children }, (children) => (
            <>
              {(addonBefore || icon) && (
                <Box {...styles.addon({ slot: "before" })}>
                  {addonBefore ?? <Icon asChild>{icon}</Icon>}
                </Box>
              )}

              <Group flex="1" flexDirection="column" gap="0" maxW="full">
                <Group asChild {...styles.title()} id={labelId}>
                  {fallbackSpan(children)}
                </Group>

                {description && (
                  <Text asChild {...styles.description()} id={descriptionId}>
                    {fallbackSpan(description)}
                  </Text>
                )}
              </Group>

              {addonAfter && (
                <Box {...styles.addon({ slot: "after" })}>{addonAfter}</Box>
              )}
            </>
          ))}
        </Comp>
      </Group>
    );
  },
);

ListboxItem.displayName = "@optiaxiom/react/ListboxItem";
