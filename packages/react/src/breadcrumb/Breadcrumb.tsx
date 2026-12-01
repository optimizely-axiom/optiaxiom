import { IconEllipsisStroke } from "@optiaxiom/icons/IconEllipsisStroke";
import { forwardRef, Fragment, type ReactNode } from "react";

import { Box, type BoxProps, extractBoxProps } from "../box";
import { Link } from "../link";
import { useMessages } from "../locale";
import { Menu, MenuContent, MenuTrigger } from "../menu";
import { Text } from "../text";
import { Tooltip } from "../tooltip";
import { BreadcrumbNode } from "./BreadcrumbNode";

import * as styles from "./Breadcrumb.css";

export type BreadcrumbProps = BoxProps<
  "nav",
  {
    /**
     * The items we want to render.
     */
    items: Array<{
      /**
       * Display content inside the item after the label.
       */
      addonAfter?: ReactNode;
      /**
       * Handler that is called when an item is selected either via keyboard or mouse.
       */
      execute?: () => void;
      /**
       * Render a link with the given value as the `href` attribute. Items
       * without `href` or `execute` render as plain text.
       */
      href?: string;
      /**
       * The content of the item.
       */
      label: string;
    }>;
    /**
     * The maximum number of breadcrumb items to show before truncating.
     */
    maxItems?: number;
  }
>;

/**
 * Display a list of links showing the location of the current page in the navigational hierarchy.
 *
 * @category navigation
 * @since 1.6.0
 */
export const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>(
  ({ className, items, maxItems = 3, ...props }, ref) => {
    const { boxProps, restProps } = extractBoxProps(props);
    const messages = useMessages();

    return (
      <Box asChild className={className} {...boxProps}>
        <nav aria-label={messages["Breadcrumb"]} ref={ref} {...restProps}>
          <Box asChild {...styles.list()}>
            <ol>
              {renderItems(
                items,
                maxItems,
                messages["More items"],
                (item, index) => (
                  <BreadcrumbNode addonAfter={item.addonAfter}>
                    <Tooltip auto content={item.label}>
                      <Text asChild truncate>
                        {index === items.length - 1 ||
                        (!item.href && !item.execute) ? (
                          <Box
                            aria-current={
                              index === items.length - 1 ? "page" : undefined
                            }
                          >
                            {item.label}
                          </Box>
                        ) : item.href ? (
                          <Link
                            appearance="subtle"
                            href={item.href}
                            {...styles.link()}
                          >
                            {item.label}
                          </Link>
                        ) : (
                          <Link appearance="subtle" asChild {...styles.link()}>
                            <button onClick={() => item.execute?.()}>
                              {item.label}
                            </button>
                          </Link>
                        )}
                      </Text>
                    </Tooltip>
                  </BreadcrumbNode>
                ),
              )}
            </ol>
          </Box>
        </nav>
      </Box>
    );
  },
);

Breadcrumb.displayName = "@optiaxiom/react/Breadcrumb";

const renderItems = (
  items: BreadcrumbProps["items"],
  limit = items.length,
  moreLabel: string,
  renderItem: (
    item: BreadcrumbProps["items"][number],
    index: number,
  ) => ReactNode,
) => {
  if (limit < 0) {
    limit = 0;
  }
  if (limit > items.length || typeof limit !== "number") {
    limit = items.length;
  }

  const boundaries = [
    0,
    Math.floor(limit / 2),
    items.length - Math.ceil(limit / 2),
    items.length,
  ];
  return [
    ...items
      .slice(boundaries[0], boundaries[1])
      .map((item, index) => (
        <Fragment key={"left" + index}>{renderItem(item, index)}</Fragment>
      )),
    boundaries[2] > boundaries[1] && (
      <BreadcrumbNode key="ellipsis">
        <Menu options={items.slice(boundaries[1], boundaries[2])}>
          <MenuTrigger
            appearance="subtle"
            aria-label={moreLabel}
            icon={
              <Box asChild color="fg.tertiary">
                <IconEllipsisStroke />
              </Box>
            }
          />
          <MenuContent />
        </Menu>
      </BreadcrumbNode>
    ),
    ...items
      .slice(boundaries[2], boundaries[3])
      .map((item, index) => (
        <Fragment key={"right" + index}>
          {renderItem(item, boundaries[2] + index)}
        </Fragment>
      )),
  ];
};
