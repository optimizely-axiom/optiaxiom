import { IconCheckCircleSolid } from "@optiaxiom/icons/IconCheckCircleSolid";
import { IconCircleExclamation } from "@optiaxiom/icons/IconCircleExclamation";
import { IconTriangleExclamation } from "@optiaxiom/icons/IconTriangleExclamation";
import { useId } from "@radix-ui/react-id";
import {
  type ComponentPropsWithoutRef,
  createElement,
  forwardRef,
  type ReactNode,
  useState,
} from "react";

import { Box, type BoxProps } from "../box";
import { Group } from "../group";
import { useMessages } from "../locale";
import { SuggestionAlert } from "../suggestion";
import { fallbackSpan } from "../utils";
import { FieldProvider } from "./FieldContext";
import { FieldCount } from "./FieldCount";
import { FieldLabel } from "./FieldLabel";

export type FieldProps = BoxProps<
  "div",
  Pick<
    ComponentPropsWithoutRef<typeof FieldLabel>,
    "info" | "inputId" | "labelId" | "required"
  > & {
    /**
     * Provide description and help text for the field.
     */
    description?: ReactNode;
    /**
     * Display validation or other errors for the input.
     */
    error?: ReactNode;
    /**
     * The label of the field.
     */
    label?: ReactNode;
    /**
     * Show the input's character count against its `maxLength`.
     */
    showCount?: boolean;
    /**
     * Confirm that the input's value passed a check, such as an available
     * name. Hidden while `error` or `warning` is set.
     */
    success?: ReactNode;
    /**
     * Flag a value that is allowed but probably needs attention, such as
     * missing alt text. Unlike `error`, it does not mark the input invalid.
     * Hidden while `error` is set.
     */
    warning?: ReactNode;
  }
>;

const mapStatusToMessage = {
  error: {
    color: "fg.error",
    icon: IconCircleExclamation,
    iconColor: undefined,
    role: "alert",
  },
  success: {
    color: "fg.tertiary",
    icon: IconCheckCircleSolid,
    iconColor: "fg.success.strong",
    role: undefined,
  },
  warning: {
    color: "fg.tertiary",
    icon: IconTriangleExclamation,
    iconColor: "fg.warning.strong",
    role: "status",
  },
} as const;

/**
 * Wrapper for inputs to provide context such as label/help/required etc.
 *
 * Size the `Field` (for example with `w`), not the input inside it. The input
 * stretches to the field's width, so the description, error and character
 * count line up with it.
 *
 * When the input sets `maxLength`, add `showCount` so users see how close they
 * are to the limit. Typing otherwise stops at the limit with no feedback.
 *
 * @category form
 * @since 0.1.0
 */
export const Field = forwardRef<HTMLDivElement, FieldProps>(
  (
    {
      children,
      description,
      error,
      info,
      inputId: inputIdProp,
      label,
      labelId: labelIdProp,
      required,
      showCount,
      success,
      warning,
      ...props
    },
    ref,
  ) => {
    const inputId = useId(inputIdProp);
    const descriptionId = useId();
    const messageId = useId();
    const labelId = useId(labelIdProp);
    const countId = useId();
    const messages = useMessages();
    const [countState, setCount] = useState<{
      length: number;
      maxLength: number;
    }>();
    const count = showCount ? countState : undefined;

    const status = error
      ? "error"
      : warning
        ? "warning"
        : success
          ? "success"
          : undefined;
    const message = status && { error, success, warning }[status];

    const descriptionNode = description && (
      <Box
        asChild
        color="fg.tertiary"
        flex={count ? "1" : undefined}
        fontSize="sm"
        id={descriptionId}
      >
        {fallbackSpan(description)}
      </Box>
    );

    return (
      <Group flexDirection="column" gap="4" ref={ref} {...props}>
        {label && (
          <FieldLabel
            info={info}
            inputId={inputId}
            labelId={labelId}
            required={required}
          >
            {label}
          </FieldLabel>
        )}
        <FieldProvider
          countId={count ? countId : undefined}
          descriptionId={description ? descriptionId : undefined}
          error={!!error}
          inputId={inputId}
          labelId={label ? labelId : undefined}
          messageId={status ? messageId : undefined}
          onCountChange={showCount ? setCount : undefined}
        >
          {children}
        </FieldProvider>
        {status && message !== true && (
          <Group
            alignItems="start"
            color={mapStatusToMessage[status].color}
            fontSize="sm"
            gap="4"
            id={messageId}
            role={mapStatusToMessage[status].role}
          >
            <Box
              asChild
              color={mapStatusToMessage[status].iconColor}
              flex="none"
              size="16"
            >
              {createElement(mapStatusToMessage[status].icon, {
                "aria-label": {
                  error: messages["Error"],
                  success: messages["Success"],
                  warning: messages["Warning"],
                }[status],
                filled: true,
              })}
            </Box>
            {message}
          </Group>
        )}
        {count ? (
          <Group alignItems="start" gap="8">
            {descriptionNode}
            <FieldCount
              color="fg.tertiary"
              fontSize="sm"
              id={countId}
              length={count.length}
              maxLength={count.maxLength}
            />
          </Group>
        ) : (
          descriptionNode
        )}
        <SuggestionAlert />
      </Group>
    );
  },
);

Field.displayName = "@optiaxiom/react/Field";
