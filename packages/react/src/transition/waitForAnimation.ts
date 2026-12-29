import type { RefObject } from "react";

/**
 * Resolves once every running animation on `transitions` has finished or been
 * canceled. Never resolves if `signal` aborts first.
 */
export const waitForAnimation = (
  transitions: RefObject<HTMLElement>[],
  signal: AbortSignal,
) =>
  new Promise<void>((resolve) => {
    void Promise.allSettled(
      transitions.flatMap<Promise<unknown>>((ref) =>
        typeof ref.current?.getAnimations === "function"
          ? ref.current?.getAnimations().map((animation) => animation.finished)
          : [Promise.resolve()],
      ),
    ).then(() => {
      if (!signal.aborted) {
        resolve();
      }
    });
  });
