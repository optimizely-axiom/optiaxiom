import { IconCalendar } from "@optiaxiom/icons/IconCalendar";
import { IconXmark } from "@optiaxiom/icons/IconXmark";
import { useId } from "@radix-ui/react-id";
import { useControllableState } from "@radix-ui/react-use-controllable-state";
import clsx from "clsx";
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  useRef,
  useState,
} from "react";

import { Button } from "../button";
import { Calendar } from "../calendar";
import { useFieldContext } from "../field/internals";
import { useObserveValue, useResponsiveMatches } from "../hooks";
import { Input } from "../input";
import { useMessages } from "../locale";
import {
  type ExcludeProps,
  type ExtendProps,
  toInstant,
  toPlainDate,
  toPlainDateTime,
} from "../utils";
import { VisuallyHidden } from "../visually-hidden";
import { DateInputAnchor } from "./DateInputAnchor";
import { DateInputBody } from "./DateInputBody";
import { DateInputContent } from "./DateInputContent";
import { DateInputProvider } from "./DateInputContext";
import { DateInputFooter } from "./DateInputFooter";
import { DateInputPopover } from "./DateInputPopover";
import { DateInputTrigger } from "./DateInputTrigger";

import * as styles from "./DateInput.css";

export type DateInputProps = ExtendProps<
  ExcludeProps<ComponentPropsWithoutRef<typeof Input>, "inputMode" | "pattern">,
  Pick<
    ComponentPropsWithoutRef<typeof Calendar>,
    "holiday" | "placeholder" | "weekend"
  > & {
    /**
     * The latest date the user can enter, in the same format as `value`:
     * `YYYY-MM-DD` for `type="date"`, and `YYYY-MM-DDTHH:MM` for
     * `type="datetime-local"` (e.g. "2030-12-31T23:59"). The browser ignores a
     * value in the wrong format.
     */
    max?: ComponentPropsWithoutRef<"input">["max"];
    /**
     * The earliest date the user can enter, in the same format as `value`:
     * `YYYY-MM-DD` for `type="date"`, and `YYYY-MM-DDTHH:MM` for
     * `type="datetime-local"` (e.g. "2025-01-01T00:00"). The browser ignores a
     * value in the wrong format.
     */
    min?: ComponentPropsWithoutRef<"input">["min"];
    /**
     * The default date and time to use in the calendar picker when no value has
     * been selected.
     *
     * **NOTE:** This is NOT a placeholder hint text for the input field. Native
     * date inputs do not support placeholder text. The value format must be an
     * Instant, PlainDate, PlainDateTime, or PlainTime (e.g., "2024-01-01",
     * "2024-01-01T12:00", "12:00").
     *
     * @example
     * // Set default time to noon when picking dates
     * <DateInput placeholder="12:00" />
     *
     * // Set default date to a specific date
     * <DateInput placeholder="2024-01-01" />
     */
    placeholder?: string;
    /**
     * Control whether the input allows only date or both date and time.
     */
    type?: "date" | "datetime-local";
  }
>;

/**
 * Input field with calendar that lets user enter dates.
 *
 * Important Notes:
 * - The `placeholder` prop sets the default date/time in the calendar picker,
 *   NOT hint text for the input field (native date inputs don't support that)
 * - Don't use `addonBefore` as it will override the calendar icon that opens
 *   the date picker popover
 *
 * @category form
 * @category date
 * @since 1.4.0
 */
export const DateInput = forwardRef<HTMLInputElement, DateInputProps>(
  (
    {
      className,
      disabled,
      holiday,
      max: maxProp,
      min: minProp,
      onChange,
      placeholder,
      step,
      type = "date",
      weekend,
      ...props
    },
    outerRef,
  ) => {
    const { labelId: fieldLabelId } = useFieldContext(
      "@optiaxiom/react/DateInput",
    );
    const labelId = useId();
    const messages = useMessages();
    // Phones get the calendar in a dialog: a popover under the field leaves
    // little room for it.
    const popover = useResponsiveMatches({ base: false, sm: true });

    const [open, setOpen] = useState(false);
    const hasInteractedOutsideRef = useRef(false);
    const pickerRef = useRef<HTMLButtonElement>(null);

    const innerRef = useRef<HTMLInputElement>(null);

    const [value, setValue] = useControllableState({
      caller: "@optiaxiom/react/DateInput",
      defaultProp: props.defaultValue,
      prop: props.value,
    });
    const [ref, forceValueChange] = useObserveValue(
      innerRef,
      outerRef,
      setValue,
    );
    const instant =
      typeof value === "string" ? (toInstant(value) ?? null) : null;

    // Bounds keep Chrome's year segment to 4 digits. A `datetime-local` input
    // ignores a date-only bound, so its defaults carry a time.
    const withTime = type === "datetime-local";
    const max = maxProp || `2100-12-31${withTime ? "T23:59" : ""}`;
    const min = minProp || `1900-01-01${withTime ? "T00:00" : ""}`;
    const maxDate = max ? toInstant(max) : undefined;
    const minDate = min ? toInstant(min) : undefined;

    return (
      <DateInputProvider popover={popover}>
        <DateInputPopover onOpenChange={setOpen} open={!disabled && open}>
          <DateInputAnchor>
            <Input
              addonAfter={
                value &&
                !props.readOnly &&
                !props.required && (
                  <Button
                    appearance="subtle"
                    aria-label={messages["Clear"]}
                    icon={<IconXmark />}
                    onPointerDown={(event) => {
                      event.preventDefault();
                      forceValueChange("");
                    }}
                    tabIndex={-1}
                    {...styles.clear()}
                  />
                )
              }
              addonBefore={
                <DateInputTrigger
                  aria-label={messages["Show date picker"]}
                  asChild
                  onClick={(event) => {
                    if (props.readOnly) {
                      event.preventDefault();
                    }
                  }}
                  ref={pickerRef}
                  role="img"
                  {...styles.picker()}
                >
                  <IconCalendar />
                </DateInputTrigger>
              }
              asChild
              disabled={disabled}
              max={max}
              min={min}
              onChange={(event) => {
                onChange?.(event);
                setValue(event.target.value);
              }}
              onClick={(e) => {
                if (
                  globalThis.CSS?.supports?.(
                    "selector(::-webkit-datetime-edit)",
                  )
                ) {
                  e.preventDefault();
                }
              }}
              onKeyDown={(e) => {
                if (
                  globalThis.CSS?.supports?.(
                    "selector(::-webkit-datetime-edit)",
                  )
                ) {
                  if (e.key === " ") {
                    e.preventDefault();
                    if (!props.readOnly) {
                      setOpen(true);
                    }
                  } else if (e.key === "Escape") {
                    e.preventDefault();
                    setOpen(false);
                  }
                }
              }}
              ref={ref}
              step={step}
              type={type}
              {...styles.date({}, className)}
              {...props}
            >
              <input {...styles.input()} />
            </Input>
          </DateInputAnchor>
          <DateInputContent
            aria-labelledby={clsx(labelId, fieldLabelId)}
            onCloseAutoFocus={(event) => {
              // Read and cleared on every close, so a click outside a popover
              // never carries over to a dialog after the breakpoint flips.
              const interactedOutside = hasInteractedOutsideRef.current;
              hasInteractedOutsideRef.current = false;
              if (popover && interactedOutside) {
                return;
              }

              event.preventDefault();
              innerRef.current?.focus();
            }}
            onInteractOutside={(event) => {
              if (!(
                event.target instanceof Node &&
                pickerRef.current?.contains(event.target)
              )) {
                hasInteractedOutsideRef.current = true;
              }
            }}
          >
            <VisuallyHidden asChild id={labelId}>
              <h2>{messages["Calendar"]}</h2>
            </VisuallyHidden>
            <DateInputBody>
              <Calendar
                holiday={holiday}
                max={maxDate}
                min={minDate}
                onValueChange={(date) => {
                  if (!date) {
                    return;
                  }

                  forceValueChange(
                    type === "datetime-local"
                      ? toPlainDateTime(date)
                      : toPlainDate(date),
                  );
                  if (type === "date") {
                    setOpen(false);
                  }
                }}
                placeholder={placeholder}
                step={step}
                type={type}
                value={instant}
                weekend={weekend}
              />
            </DateInputBody>
            {/* The dialog always gets one: a modal needs a visible way out. */}
            {(type === "datetime-local" || !popover) && (
              <DateInputFooter>
                <Button
                  appearance={popover ? "default" : "primary"}
                  flex="none"
                  justifyContent="center"
                  onClick={() => setOpen(false)}
                >
                  {messages["Done"]}
                </Button>
              </DateInputFooter>
            )}
          </DateInputContent>
        </DateInputPopover>
      </DateInputProvider>
    );
  },
);

DateInput.displayName = "@optiaxiom/react/DateInput";
