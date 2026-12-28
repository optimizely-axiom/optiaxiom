import { IconCalendar } from "@optiaxiom/icons/IconCalendar";
import { IconXmark } from "@optiaxiom/icons/IconXmark";
import { useId } from "@radix-ui/react-id";
import { useControllableState } from "@radix-ui/react-use-controllable-state";
import { createDateInputController } from "@ui-sdk/react/date-input";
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
import { useLocaleContext, useMessages } from "../locale";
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
import { DateInputControl } from "./DateInputControl";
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
     * The initial value of the input, when uncontrolled, in the same format as
     * `value`.
     */
    defaultValue?: string;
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
    /**
     * The value of the input. Use with `onValueChange` to control it:
     * `YYYY-MM-DD` for `type="date"`, and `YYYY-MM-DDTHH:MM` for
     * `type="datetime-local"`.
     */
    value?: string;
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
      "aria-label": ariaLabel,
      className,
      defaultValue,
      disabled,
      holiday,
      max: maxProp,
      min: minProp,
      name,
      onChange,
      onValueChange,
      placeholder,
      required,
      step,
      type = "date",
      value: valueProp,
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
    const { locale } = useLocaleContext("@optiaxiom/react/DateInput");
    const [controller] = useState(createDateInputController);
    // Phones get the calendar in a dialog: a popover under the field leaves
    // little room for it.
    const popover = useResponsiveMatches({ base: false, sm: true });

    const [open, setOpen] = useState(false);
    const hasInteractedOutsideRef = useRef(false);
    const pickerRef = useRef<HTMLButtonElement>(null);

    const innerRef = useRef<HTMLInputElement>(null);
    const [value, setValue] = useControllableState({
      caller: "@optiaxiom/react/DateInput",
      defaultProp: defaultValue ?? "",
      prop: valueProp,
    });
    const [ref, forceValueChange] = useObserveValue(
      innerRef,
      outerRef,
      setValue,
    );
    const instant = toInstant(value) ?? null;

    // Bounds keep the calendar to 4-digit years. A `datetime-local` bound
    // carries a time.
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
                !required && (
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
                >
                  <IconCalendar />
                </DateInputTrigger>
              }
              asChild
              disabled={disabled}
              onKeyDown={(e) => {
                if (e.key === " ") {
                  e.preventDefault();
                  if (!props.readOnly) {
                    setOpen(true);
                  }
                } else if (e.key === "Escape" && popover) {
                  e.preventDefault();
                  setOpen(false);
                }
              }}
              {...styles.date({}, className)}
              {...props}
            >
              <DateInputControl
                aria-label={ariaLabel}
                controller={controller}
                granularity={
                  type === "date"
                    ? "day"
                    : step && Number(step) % 60 !== 0
                      ? "second"
                      : "minute"
                }
                input={{
                  defaultValue,
                  max,
                  min,
                  name,
                  onChange: (event) => {
                    onChange?.(event);
                    onValueChange?.(event.target.value);
                    setValue(event.target.value);
                  },
                  ref,
                  required,
                  step,
                  type,
                  value: valueProp,
                }}
                labelId={fieldLabelId}
                locale={locale}
                max={maxProp?.toString()}
                min={minProp?.toString()}
                onValueChange={(next) => forceValueChange(next ?? "")}
                value={value || null}
              />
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
              if (popover) {
                controller.focus();
              } else {
                // The segment group, not a segment: focusing a segment opens
                // the phone keyboard.
                innerRef.current?.parentElement?.focus();
              }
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
