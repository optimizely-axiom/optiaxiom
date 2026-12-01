import { FillContext } from "@optiaxiom/icons/internals";
import { createSlot } from "@radix-ui/react-slot";
import { useLayoutEffect } from "@radix-ui/react-use-layout-effect";
import { forwardRef, type ReactNode } from "react";

import { Box, type BoxProps, extractBoxProps } from "../box";
import { Group } from "../group";
import { Icon } from "../icon";
import { useSidebarContext } from "../sidebar/internals";
import { Text } from "../text";
import { Tooltip } from "../tooltip";
import { decorateChildren, fallbackSpan } from "../utils";

import * as styles from "./NavItem.css";

const Slot = createSlot("@optiaxiom/react/NavItem");

export type NavItemProps = BoxProps<
  "button",
  {
    /**
     * Whether the nav item is currently active. Sets `aria-current="page"`,
     * or `aria-current="true"` in the primary nav while a `SubNav` item is
     * active. Renders an `@optiaxiom/icons` `icon` filled while active.
     */
    active?: boolean;
    /**
     * Display content inside the button after `children`.
     */
    addonAfter?: ReactNode;
    /**
     * Display an icon before button content.
     */
    icon?: ReactNode;
  }
>;

/**
 * @group Sidebar
 */
export const NavItem = forwardRef<HTMLButtonElement, NavItemProps>(
  (
    {
      active,
      addonAfter,
      asChild,
      children,
      className,
      disabled,
      icon,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    const { boxProps, restProps } = extractBoxProps(props);

    const { current, expanded, onActiveChange } = useSidebarContext(
      "@optiaxiom/react/NavItem",
    );
    // A layout effect so the Sidebar re-renders with the corrected `current`
    // before paint; a passive effect leaves a frame where both the primary and
    // `SubNav` items say `aria-current="page"`.
    useLayoutEffect(() => {
      if (!active) {
        return;
      }
      onActiveChange(true);
      return () => onActiveChange(false);
    }, [active, onActiveChange]);

    let tooltip = null;
    children = decorateChildren({ asChild, children }, (children) => {
      tooltip = children;
      return (
        <>
          {icon ? (
            <Box display="grid" flex="none" placeItems="center" size="lg">
              <FillContext.Provider value={{ filled: active }}>
                <Icon asChild>{icon}</Icon>
              </FillContext.Provider>
            </Box>
          ) : (
            <Box flex="none" size="12" />
          )}

          <Box {...styles.label({ expanded: Boolean(expanded) })}>
            <Text truncate>{children}</Text>

            {addonAfter && (
              <Box asChild display="flex" flex="none">
                {fallbackSpan(addonAfter)}
              </Box>
            )}
          </Box>
        </>
      );
    });

    return (
      <Group asChild flexDirection="column" gap="16">
        <li>
          <Tooltip
            content={props["aria-label"] || tooltip}
            disabled={expanded}
            side="right"
          >
            <Box
              asChild
              data-disabled={disabled ? "" : undefined}
              data-state={active ? "active" : undefined}
              {...styles.item({}, className)}
              {...boxProps}
            >
              <Comp
                aria-current={active ? current : undefined}
                disabled={disabled}
                ref={ref}
                {...restProps}
              >
                {children}
              </Comp>
            </Box>
          </Tooltip>
        </li>
      </Group>
    );
  },
);

NavItem.displayName = "@optiaxiom/react/NavItem";
