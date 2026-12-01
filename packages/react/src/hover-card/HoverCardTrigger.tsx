import * as RadixHoverCard from "@radix-ui/react-hover-card";
import * as RadixPopper from "@radix-ui/react-popper";
import { forwardRef } from "react";

import { Box, type BoxProps, extractBoxProps } from "../box";
import { useHoverCardAnchorContext } from "./HoverCardAnchorContext";
import { useHoverCardScope } from "./useHoverCardScope";

import * as styles from "./HoverCardTrigger.css";

export type HoverCardTriggerProps = BoxProps<typeof RadixHoverCard.Trigger>;

const useDetachedPopperScope = RadixPopper.createPopperScope();

/**
 * @group HoverCard
 */
export const HoverCardTrigger = forwardRef<
  HTMLAnchorElement,
  HoverCardTriggerProps
>(({ children, className, ...props }, ref) => {
  const { boxProps, restProps } = extractBoxProps(props);

  const { anchorRef } = useHoverCardAnchorContext(
    "@optiaxiom/react/HoverCardTrigger",
  );
  const { __scopeHoverCard } = useHoverCardScope(undefined);
  const { __scopePopper: detachedScope } = useDetachedPopperScope(undefined);

  /**
   * The trigger registers itself as the card's anchor every time it renders,
   * so inside an anchor it gets a Popper of its own and the card anchors to
   * `anchorRef`.
   */
  const trigger = (
    <Box asChild {...styles.trigger({}, className)} {...boxProps}>
      <RadixHoverCard.Trigger
        ref={ref}
        {...restProps}
        {...{
          __scopeHoverCard: anchorRef
            ? { ...__scopeHoverCard, ...detachedScope }
            : __scopeHoverCard,
        }}
      >
        {children}
      </RadixHoverCard.Trigger>
    </Box>
  );

  return anchorRef ? (
    <>
      <RadixPopper.Anchor
        virtualRef={anchorRef}
        {...{ __scopePopper: __scopeHoverCard }}
      />

      <RadixPopper.Root {...{ __scopePopper: detachedScope }}>
        {trigger}
      </RadixPopper.Root>
    </>
  ) : (
    trigger
  );
});

HoverCardTrigger.displayName = "@optiaxiom/react/HoverCardTrigger";
