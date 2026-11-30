import * as RadixPopper from "@radix-ui/react-popper";

const usePopperScope = RadixPopper.createPopperScope();

/**
 * Scopes only the Popper part of Radix Tooltip, so `TooltipAnchor` reaches it.
 * Not a full Tooltip scope: Radix would then look up the provider in that
 * scope and miss the app's TooltipProvider.
 */
// Annotated so the emitted .d.ts names the type through react-popper (TS2883).
export const useTooltipScope = (): {
  __scopeTooltip: ReturnType<
    ReturnType<typeof RadixPopper.createPopperScope>
  >["__scopePopper"];
} => ({
  __scopeTooltip: usePopperScope(undefined).__scopePopper,
});
