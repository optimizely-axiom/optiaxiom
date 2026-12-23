import { IconCalendar } from "@optiaxiom/icons/IconCalendar";
import { IconXmark } from "@optiaxiom/icons/IconXmark";
import { useId } from "@radix-ui/react-id";
import { useControllableState } from "@radix-ui/react-use-controllable-state";
import { createDateInputController } from "@ui-sdk/react/date-input";
import clsx from "clsx";
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

import { Button } from "../button";
import { Calendar } from "../calendar";
import { Dialog, DialogBody, DialogContent, DialogFooter } from "../dialog";
import { useFieldContext } from "../field/internals";
import { useObserveValue, useResponsiveMatches, useTimeout } from "../hooks";
import { Input } from "../input";
import { useLocaleContext, useMessages } from "../locale";
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverTrigger,
} from "../popover";
import {
  type ExcludeProps,
  type ExtendProps,
  toInstant,
  toPlainDate,
  toPlainDateTime,
} from "../utils";
import { VisuallyHidden } from "../visually-hidden";
import { DateInputControl } from "./DateInputControl";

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
    const ariaLabelId = useId();
    const dialogId = useId();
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
    const [value = "", setValue] = useControllableState<string>({
      caller: "@optiaxiom/react/DateInput",
      defaultProp: typeof defaultValue === "string" ? defaultValue : "",
      prop: typeof valueProp === "string" ? valueProp : undefined,
    });
    const [ref, changeValue] = useObserveValue(innerRef, outerRef, setValue);
    const { clear, start } = useTimeout();
    useEffect(() => {
      // A reset restores the native value without its setter, so the segments
      // read it back. `reset` fires before the form restores the values.
      const form = innerRef.current?.form;
      const onReset = () =>
        start(() => setValue(innerRef.current?.value ?? ""));
      form?.addEventListener("reset", onReset);
      return () => {
        clear();
        form?.removeEventListener("reset", onReset);
      };
    }, [clear, setValue, start]);
    const instant =
      typeof value === "string" ? (toInstant(value) ?? null) : null;

    // Bounds keep the calendar to 4-digit years. A `datetime-local` bound
    // carries a time.
    const withTime = type === "datetime-local";
    const max = maxProp || `2100-12-31${withTime ? "T23:59" : ""}`;
    const min = minProp || `1900-01-01${withTime ? "T00:00" : ""}`;
    const maxDate = max ? toInstant(max) : undefined;
    const minDate = min ? toInstant(min) : undefined;

    const calendar = (
      <Calendar
        holiday={holiday}
        max={maxDate}
        min={minDate}
        onValueChange={(date) => {
          if (!date) {
            return;
          }

          changeValue(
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
    );
    const done: ReactNode = type === "datetime-local" && (
      <Button
        appearance={popover ? "default" : "primary"}
        flex="none"
        justifyContent="center"
        onClick={() => setOpen(false)}
      >
        {messages["Done"]}
      </Button>
    );

    return (
      <>
        {/* The field stays under Popover on every screen, so crossing the
          breakpoint never remounts it. Phones open the Dialog beside it. */}
        <Popover onOpenChange={setOpen} open={popover && !disabled && open}>
          <PopoverAnchor>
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
                      changeValue("");
                    }}
                    tabIndex={-1}
                    {...styles.clear()}
                  />
                )
              }
              addonBefore={
                <PopoverTrigger
                  aria-label={messages["Show date picker"]}
                  asChild
                  onClick={(event) => {
                    if (props.readOnly) {
                      event.preventDefault();
                    }
                  }}
                  ref={pickerRef}
                  role="img"
                  {...(!popover && {
                    "aria-controls": dialogId,
                    "aria-expanded": !disabled && open,
                  })}
                >
                  <IconCalendar />
                </PopoverTrigger>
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
                controller={controller}
                granularity={
                  type === "date"
                    ? "day"
                    : step && Number(step) % 60 !== 0
                      ? "second"
                      : "minute"
                }
                input={{
                  "aria-label": ariaLabel,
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
                locale={locale}
                max={maxProp?.toString()}
                min={minProp?.toString()}
                nameId={fieldLabelId ?? (ariaLabel ? ariaLabelId : undefined)}
                onValueChange={(next) => changeValue(next ?? "")}
                value={value || null}
              />
            </Input>
            {!fieldLabelId && ariaLabel && (
              <VisuallyHidden id={ariaLabelId}>{ariaLabel}</VisuallyHidden>
            )}
          </PopoverAnchor>
          {popover && (
            <PopoverContent
              aria-labelledby={clsx(labelId, fieldLabelId)}
              gap="8"
              onCloseAutoFocus={(event) => {
                if (hasInteractedOutsideRef.current) {
                  hasInteractedOutsideRef.current = false;
                } else {
                  event.preventDefault();
                  controller.focus();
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
              {calendar}
              {done}
            </PopoverContent>
          )}
        </Popover>
        {!popover && (
          <Dialog onOpenChange={setOpen} open={!disabled && open}>
            <DialogContent
              aria-labelledby={clsx(labelId, fieldLabelId)}
              id={dialogId}
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                // The segment group, not a segment: focusing a segment opens
                // the phone keyboard.
                innerRef.current?.parentElement?.focus();
              }}
              size="sm"
            >
              <VisuallyHidden asChild id={labelId}>
                <h2>{messages["Calendar"]}</h2>
              </VisuallyHidden>
              <DialogBody alignItems="center">{calendar}</DialogBody>
              {done && <DialogFooter>{done}</DialogFooter>}
            </DialogContent>
          </Dialog>
        )}
      </>
    );
  },
);

DateInput.displayName = "@optiaxiom/react/DateInput";
