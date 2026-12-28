import { useComposedRefs } from "@radix-ui/react-compose-refs";
import {
  type DateInputOptions,
  DateInputSegment,
  DateInput as UiDateInput,
} from "@ui-sdk/react/date-input";
import {
  type ComponentPropsWithRef,
  type FocusEvent,
  forwardRef,
  useEffect,
  useMemo,
  useRef,
} from "react";

import { Box, type BoxProps } from "../box";
import { VisuallyHidden } from "../visually-hidden";

import * as styles from "./DateInputControl.css";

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
       * The id of the field label, which names the segment group.
       */
      labelId?: string;
      /**
       * Whether the value can be seen but not changed.
       */
      readOnly?: boolean;
    }
>;

/**
 * The segments the user edits, over a visually hidden native input that holds
 * the value. The native input keeps the id, `name`, `ref`, `onChange`, focus
 * events and form validation of a native date input, so forms that drive one
 * keep working.
 *
 * It sits where `Input` puts its control: the control's ref and native input
 * props go to the native input, and the rest to the segment group.
 *
 * As in ui-sdk, the group carries the field name and description, and each
 * segment is named by its unit, so a screen reader reads the field once on
 * entering it and only the unit on moving between segments.
 */
export const DateInputControl = forwardRef<
  HTMLInputElement,
  DateInputControlProps
>(
  (
    {
      "aria-describedby": describedBy,
      "aria-invalid": invalid,
      "aria-labelledby": labelledBy,
      autoComplete,
      autoFocus,
      className,
      controller,
      disabled,
      form,
      granularity,
      id,
      input: { ref: inputRef, ...input },
      labelId,
      locale,
      max,
      min,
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
    const composedRef = useComposedRefs(ref, inputRef, nativeRef);

    useEffect(() => {
      if (autoFocus) {
        controller?.focus();
      }
      // A remount, such as `DateInput` crossing the breakpoint where it swaps
      // its popover for a dialog, starts the native input from `defaultValue`
      // again, behind the value the segments show.
      if (nativeRef.current && nativeRef.current.value !== (value ?? "")) {
        nativeRef.current.value = value ?? "";
      }
      // Only on mount, like the native attribute.
      // oxlint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Placeholders follow the browser: the first letter of each date field
    // name in the locale (mm/dd/yyyy, TT.MM.JJJJ), the whole name in scripts
    // without letter case (年/月/日), and dashes for time fields.
    const fieldNames = useMemo(
      () => new Intl.DisplayNames(locale, { type: "dateTimeField" }),
      [locale],
    );
    const placeholder = (type: string) => {
      if (type !== "day" && type !== "month" && type !== "year") {
        return "--";
      }
      const name = fieldNames.of(type) ?? type;
      const letter = name.charAt(0);
      return letter.toLowerCase() === letter.toUpperCase()
        ? name
        : letter.repeat(type === "year" ? 4 : 2);
    };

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
            aria-describedby={describedBy}
            aria-labelledby={labelledBy ?? labelId}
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
                aria-invalid={segment.editable ? invalid : undefined}
                key={segment.key}
                // ui-sdk attributes win over props; the render element wins
                // over both.
                render={
                  segment.editable ? (
                    <input placeholder={placeholder(segment.type)} />
                  ) : undefined
                }
                segment={segment}
                {...styles.segment()}
              />
            ))}
            <VisuallyHidden asChild>
              <input
                aria-hidden
                autoComplete={autoComplete}
                disabled={disabled}
                form={form}
                id={id}
                onBlur={(event) => {
                  if (!inside(event.relatedTarget)) {
                    onBlur?.(event);
                  }
                }}
                // A label click in a test DOM reaches the input as a click,
                // with no focus.
                onClick={() => controller?.focus()}
                onFocus={(event) => {
                  // A label, `Input`, form validation or `ref.focus()` focuses
                  // the segments. A replayed focus leaves focus where it is.
                  if (document.activeElement === event.currentTarget) {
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
