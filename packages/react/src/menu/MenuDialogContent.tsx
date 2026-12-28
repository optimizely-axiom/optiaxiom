import { useId } from "@radix-ui/react-id";
import clsx from "clsx";
import { type ComponentPropsWithoutRef, forwardRef } from "react";

import type { MenuContent } from "./MenuContent";

import { Box } from "../box";
import { useCommandContext } from "../command/internals";
import { DialogContent } from "../dialog";
import { useFieldContext } from "../field/internals";
import { useMessages } from "../locale";
import { VisuallyHidden } from "../visually-hidden";
import { hasItemActions, useMenuContext } from "./MenuContext";
import { useMenuSubContext } from "./MenuSubContext";

import * as styles from "./MenuDialogContent.css";

export type MenuDialogContentProps = ComponentPropsWithoutRef<
  typeof MenuContent
>;

export const MenuDialogContent = forwardRef<
  HTMLDivElement,
  MenuDialogContentProps
>(
  (
    {
      align: _align,
      "aria-label": ariaLabel,
      children,
      className,
      collisionBoundary: _collisionBoundary,
      minW: _minW,
      side: _side,
      sideOffset: _sideOffset,
      ...props
    },
    ref,
  ) => {
    const { labelId: fieldLabelId } = useFieldContext(
      "@optiaxiom/react/MenuDialogContent",
    );
    const { size, triggerRef } = useMenuContext(
      "@optiaxiom/react/MenuDialogContent",
    );
    const { highlightedItem } = useCommandContext(
      "@optiaxiom/react/MenuDialogContent",
    );
    const { open } = useMenuSubContext("@optiaxiom/react/MenuDialogContent");
    // The only popover the dialog opens is a row's actions, and MenuListbox
    // unmounts it once the highlighted row has none.
    const actionsOpen = open && hasItemActions(highlightedItem, size);
    const labelId = useId();
    const messages = useMessages();

    return (
      <DialogContent
        aria-labelledby={clsx(fieldLabelId ?? triggerRef.current?.id, labelId)}
        onPointerDownOutside={() => {
          // Allow light dismiss of menu by passing an empty method
        }}
        ref={ref}
        {...styles.content({ receded: actionsOpen }, className)}
        {...props}
      >
        {children}
        <Box {...styles.scrim({ visible: actionsOpen })} />

        <VisuallyHidden asChild>
          <h2 id={labelId}>{ariaLabel || messages["Menu"]}</h2>
        </VisuallyHidden>
      </DialogContent>
    );
  },
);

MenuDialogContent.displayName = "@optiaxiom/react/MenuDialogContent";
