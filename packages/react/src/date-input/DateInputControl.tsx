import { useComposedRefs } from "@radix-ui/react-compose-refs";
import {
  type DateInputOptions,
  DateInputSegment,
  DateInput as UiDateInput,
} from "@ui-sdk/react/date-input";
import clsx from "clsx";
import {
  type ComponentPropsWithRef,
  type FocusEvent,
  forwardRef,
  useCallback,
  useEffect,
  useRef,
} from "react";

import { Box, type BoxProps } from "../box";
import { VisuallyHidden } from "../visually-hidden";

import * as styles from "./DateInput.css";

export type DateInputControlProps = BoxProps<
  "div",
  Pick<
    ComponentPropsWithRef<"input">,
    "autoComplete" | "autoFocus" | "form" | "onBlur" | "onFocus" | "onInvalid"
  > &
    Pick<
      DateInputOptions,
      | "controller"
      | "granularity"
      | "locale"
      | "max"
      | "min"
      | "onValueChange"
      | "value"
    > & {
      /**
       * Whether the input is disabled.
       */
      disabled?: boolean;
      /**
       * Props for the native input that holds the value.
       */
      input: ComponentPropsWithRef<"input">;
      /**
       * The id of the element that names the field, read with each segment.
       */
      nameId?: string;
      /**
       * Whether the value can be seen but not changed.
       */
      readOnly?: boolean;
    }
>;

/**
 * The segments the user edits, over a visually hidden native input that holds
 * the value. The native input keeps the id, label, `name`, `ref`, `onChange`,
 * focus events and form validation of a native date input, so forms and tests
 * that drive one keep working.
 *
 * It sits where `Input` puts its control: the control's ref and native input
 * props go to the native input, and the rest to the segment group.
 */
export const DateInputControl = forwardRef<
  HTMLInputElement,
  DateInputControlProps
>(
  (
    {
      "aria-describedby": describedBy,
      "aria-invalid": invalid,
      autoComplete,
      autoFocus,
      className,
      controller,
      disabled,
      form,
      granularity,
      id,
      input: { ref: inputRef, ...input },
      locale,
      max,
      min,
      nameId,
      onBlur,
      onFocus,
      onInvalid,
      onValueChange,
      readOnly,
      value,
      ...props
    },
    ref,
  ) => {
    const rootRef = useRef<HTMLDivElement>(null);
    const nativeRef = useRef<HTMLInputElement>(null);
    const pressedRef = useRef(false);
    const boundRef = useRef<HTMLInputElement | null>(null);
    // The group moves a press that misses a segment to the nearest segment, so
    // a press on the input stops here. A native listener: React handles events
    // at the root, after the group's own listener has run.
    const pressRef = useCallback((input: HTMLInputElement | null) => {
      if (!input || input === boundRef.current) {
        return;
      }

      boundRef.current = input;
      const onPress = (event: Event) => {
        pressedRef.current = true;
        event.stopPropagation();
      };
      input.addEventListener("pointerdown", onPress);
      input.addEventListener("mousedown", onPress);
      // A label click reaches the input as a click too, and still has to land
      // on the segments: stopped, but not counted as a press.
      input.addEventListener("click", (event) => event.stopPropagation());
    }, []);
    const composedRef = useComposedRefs(ref, inputRef, nativeRef, pressRef);

    useEffect(() => {
      if (autoFocus) {
        controller?.focus();
      }
      // Only on mount, like the native attribute.
      // oxlint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const inside = (target: EventTarget | null) =>
      target instanceof Node && !!rootRef.current?.contains(target);
    // Focus moving into or out of the segments is replayed on the native
    // input, so `onFocus` and `onBlur` fire once for the field, with the
    // native input as their target.
    const relay = (type: "focusin" | "focusout") => (event: FocusEvent) => {
      if (event.target !== nativeRef.current && !inside(event.relatedTarget)) {
        nativeRef.current?.dispatchEvent(
          new globalThis.FocusEvent(type, {
            bubbles: true,
            relatedTarget: event.relatedTarget,
          }),
        );
      }
    };

    return (
      <UiDateInput
        controller={controller}
        disabled={disabled}
        granularity={granularity}
        locale={locale}
        max={max}
        min={min}
        onValueChange={onValueChange}
        readOnly={readOnly}
        render={
          <Box
            onBlur={relay("focusout")}
            onFocus={relay("focusin")}
            ref={rootRef}
            // Focusable from code only: on phones the field takes focus back
            // from the calendar without opening the keyboard.
            tabIndex={-1}
            {...styles.control({}, className)}
            {...props}
          />
        }
        value={value}
      >
        {({ segments }) => (
          <>
            {segments.map((segment) => (
              <DateInputSegment
                aria-describedby={
                  segment.editable
                    ? clsx(nameId, describedBy) || undefined
                    : undefined
                }
                aria-invalid={segment.editable ? invalid : undefined}
                key={segment.key}
                segment={segment}
                {...styles.segment()}
              />
            ))}
            <VisuallyHidden asChild>
              <input
                aria-describedby={describedBy}
                aria-hidden
                aria-invalid={invalid}
                autoComplete={autoComplete}
                disabled={disabled}
                form={form}
                id={id}
                onBlur={(event) => {
                  if (document.activeElement !== event.currentTarget) {
                    pressedRef.current = false;
                  }
                  if (!inside(event.relatedTarget)) {
                    onBlur?.(event);
                  }
                }}
                onFocus={(event) => {
                  // A label, `Input` or a `ref.focus()` call focuses the
                  // segments. A press on the input itself only comes from
                  // tests, which then type an ISO value into it. A replayed
                  // focus leaves focus where it is.
                  if (
                    document.activeElement === event.currentTarget &&
                    !pressedRef.current
                  ) {
                    controller?.focus();
                  }
                  if (!inside(event.relatedTarget)) {
                    onFocus?.(event);
                  }
                }}
                onInvalid={onInvalid}
                readOnly={readOnly}
                ref={composedRef}
                tabIndex={-1}
                {...input}
              />
            </VisuallyHidden>
          </>
        )}
      </UiDateInput>
    );
  },
);

DateInputControl.displayName = "@optiaxiom/react/DateInputControl";
