import { useComposedRefs } from "@radix-ui/react-compose-refs";
import * as RadixPopper from "@radix-ui/react-popper";
import * as RadixTooltip from "@radix-ui/react-tooltip";
import { type ComponentPropsWithoutRef, forwardRef } from "react";

import { Button } from "../button";
import { FilteredSlot } from "../filtered-slot";
import { useTooltipContext } from "./TooltipContext";
import { useTooltipScope } from "./useTooltipScope";

export type TooltipTriggerProps = ComponentPropsWithoutRef<
  typeof RadixTooltip.Trigger
>;

const useDetachedPopperScope = RadixPopper.createPopperScope();

/**
 * @group TooltipRoot
 */
export const TooltipTrigger = forwardRef<
  HTMLButtonElement,
  TooltipTriggerProps
>(({ asChild, children, ...props }, outerRef) => {
  const { hasCustomAnchor, triggerRef } = useTooltipContext(
    "@optiaxiom/react/TooltipTrigger",
  );
  const ref = useComposedRefs(triggerRef, outerRef);

  const { __scopeTooltip } = useTooltipScope();
  const { __scopePopper: detachedScope } = useDetachedPopperScope(undefined);

  /**
   * The trigger registers itself as the anchor every time it renders, so with
   * a `TooltipAnchor` it gets a Popper of its own that positions nothing.
   */
  const trigger = (
    <RadixTooltip.Trigger
      asChild
      ref={ref}
      {...props}
      {...{ __scopeTooltip: hasCustomAnchor ? detachedScope : __scopeTooltip }}
    >
      <FilteredSlot exclude="data-state">
        {asChild ? children : <Button>{children}</Button>}
      </FilteredSlot>
    </RadixTooltip.Trigger>
  );

  return hasCustomAnchor ? (
    <RadixPopper.Root {...{ __scopePopper: detachedScope }}>
      {trigger}
    </RadixPopper.Root>
  ) : (
    trigger
  );
});

TooltipTrigger.displayName = "@optiaxiom/react/TooltipTrigger";
