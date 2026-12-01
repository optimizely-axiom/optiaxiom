import { theme } from "@optiaxiom/globals";
import * as RadixTooltip from "@radix-ui/react-tooltip";
import { forwardRef } from "react";

import type { ExcludeProps } from "../utils";

import { Box, type BoxProps } from "../box";
import { Portal } from "../portal";
import { Text } from "../text";
import { Transition, TransitionGroup } from "../transition";
import { useTooltipContext } from "./TooltipContext";
import { useTooltipScope } from "./useTooltipScope";

import * as styles from "./TooltipContent.css";

export type TooltipContentProps = ExcludeProps<
  BoxProps<typeof RadixTooltip.Content, styles.ContentVariants>,
  | "alignOffset"
  | "arrowPadding"
  | "avoidCollisions"
  | "collisionBoundary"
  | "collisionPadding"
  | "forceMount"
  | "hideWhenDetached"
  | "sideOffset"
  | "sticky"
  | "updatePositionStrategy"
>;

/**
 * @group TooltipRoot
 */
export const TooltipContent = forwardRef<HTMLDivElement, TooltipContentProps>(
  (
    {
      align = "center",
      children,
      className,
      disableHoverableContent,
      side = "top",
      ...props
    },
    ref,
  ) => {
    const { open } = useTooltipContext("@optiaxiom/react/TooltipContent");

    return (
      <TransitionGroup open={open}>
        <Portal asChild>
          <Transition duration="sm" type="pop">
            <Box
              asChild
              {...styles.content({ disableHoverableContent }, className)}
              {...props}
            >
              <RadixTooltip.Content
                align={align}
                arrowPadding={6}
                forceMount
                ref={ref}
                side={side}
                sideOffset={4}
                {...useTooltipScope()}
              >
                <Text asChild fontSize="sm">
                  <div>{children}</div>
                </Text>

                <RadixTooltip.Arrow
                  fill={theme.colors["bg.default.inverse"]}
                  height={4}
                  width={8}
                  {...useTooltipScope()}
                />
              </RadixTooltip.Content>
            </Box>
          </Transition>
        </Portal>
      </TransitionGroup>
    );
  },
);

TooltipContent.displayName = "@optiaxiom/react/TooltipContent";
