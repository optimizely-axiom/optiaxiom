import { useControllableState } from "@radix-ui/react-use-controllable-state";
import {
  type ReactNode,
  type RefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { useTimeout } from "../hooks";
import { TransitionGlobalConfig } from "./TransitionGlobalConfig";
import {
  TransitionGroupProvider,
  useTransitionGroupContext,
} from "./TransitionGroupContext";
import { waitForAnimation } from "./waitForAnimation";

/**
 * Manages the presence and animation lifecycle of children during transitions.
 *
 * @category animation
 */
export function TransitionGroup({
  children,
  forceMount,
  onPresenceChange,
  open: openProp,
  presence: presenceProp,
}: {
  children?: ReactNode;
  forceMount?: boolean;
  onPresenceChange?: (presence: boolean) => void;
  open?: boolean;
  presence?: boolean;
}) {
  const [transitions, setTransitions] = useState<Array<RefObject<HTMLElement>>>(
    [],
  );
  const register = useCallback((ref: RefObject<HTMLElement>) => {
    setTransitions((transitions) => [...transitions, ref]);

    return () =>
      setTransitions((transitions) =>
        transitions.filter((transition) => transition !== ref),
      );
  }, []);

  const [presence, setPresence] = useControllableState({
    caller: "@optiaxiom/react/TransitionGroup",
    defaultProp: false,
    onChange: onPresenceChange,
    prop: presenceProp,
  });
  const { open: openParent } =
    useTransitionGroupContext("@optiaxiom/react/TransitionGroup") ?? {};
  const open = openParent === false ? openParent : openProp;
  const { clear, start } = useTimeout();
  useEffect(() => {
    // Closing cancels the opening animation, which settles its pending wait:
    // abort it, or it reopens a closed group.
    //
    // The `transitions.length` checks are not redundant with waitForAnimation:
    // under `TransitionGlobalConfig.skipAnimations`, which the testing guide
    // tells consumers to set, no Transition registers. Presence must then
    // update synchronously, or a test that closes with a synchronous
    // `fireEvent` still sees the trigger expanded.
    const controller = new AbortController();
    if (open) {
      start(() => {
        if (transitions.length) {
          void waitForAnimation(transitions, controller.signal).then(() =>
            setPresence(true),
          );
        } else {
          setPresence(true);
        }
      }, 10);
    } else {
      if (transitions.length) {
        void waitForAnimation(transitions, controller.signal).then(() =>
          setPresence(false),
        );
      } else {
        setPresence(false);
      }
    }
    return () => {
      controller.abort();
      clear();
    };
  }, [clear, open, start, setPresence, transitions]);

  const childrenRef = useRef(children);
  if (open) {
    childrenRef.current = children;
  }

  if (TransitionGlobalConfig.skipAnimations) {
    return <>{open && children}</>;
  }

  return (
    <TransitionGroupProvider
      open={open}
      presence={presence}
      register={register}
    >
      {(open || presence || forceMount) && childrenRef.current}
    </TransitionGroupProvider>
  );
}

TransitionGroup.displayName = "@optiaxiom/react/TransitionGroup";
