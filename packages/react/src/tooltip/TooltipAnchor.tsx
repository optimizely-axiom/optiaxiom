import * as RadixPopper from "@radix-ui/react-popper";
import { useLayoutEffect } from "@radix-ui/react-use-layout-effect";
import { forwardRef } from "react";

import { Box, type BoxProps } from "../box";
import { useTooltipContext } from "./TooltipContext";
import { useTooltipScope } from "./useTooltipScope";

export type TooltipAnchorProps = BoxProps<typeof RadixPopper.Anchor>;

/**
 * Position the tooltip against this element instead of the trigger.
 *
 * @group TooltipRoot
 */
export const TooltipAnchor = forwardRef<HTMLDivElement, TooltipAnchorProps>(
  ({ asChild, children, ...props }, ref) => {
    const { onCustomAnchorAdd, onCustomAnchorRemove } = useTooltipContext(
      "@optiaxiom/react/TooltipAnchor",
    );
    useLayoutEffect(() => {
      onCustomAnchorAdd();
      return () => onCustomAnchorRemove();
    }, [onCustomAnchorAdd, onCustomAnchorRemove]);

    return (
      <Box
        asChild
        ref={ref}
        {...props}
        {...{ __scopePopper: useTooltipScope().__scopeTooltip }}
      >
        <RadixPopper.Anchor asChild={asChild}>{children}</RadixPopper.Anchor>
      </Box>
    );
  },
);

TooltipAnchor.displayName = "@optiaxiom/react/TooltipAnchor";
