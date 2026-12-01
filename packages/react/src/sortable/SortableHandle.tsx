import { useComposedRefs } from "@radix-ui/react-compose-refs";
import { forwardRef } from "react";

import { Box, type BoxProps } from "../box";
import { useMessages } from "../locale";
import { useSortableItemContext } from "./SortableItemContext";

import * as styles from "./SortableHandle.css";

export type SortableHandleProps = BoxProps;

/**
 * @group Sortable
 */
export const SortableHandle = forwardRef<HTMLDivElement, SortableHandleProps>(
  ({ children, className, ...props }, outerRef) => {
    const { handleRef, isDragging } = useSortableItemContext(
      "@optiaxiom/react/SortableHandle",
    );
    const ref = useComposedRefs(handleRef, outerRef);
    const messages = useMessages();

    return (
      <Box
        aria-label={messages["draggable"]}
        data-state={isDragging ? "active" : undefined}
        ref={ref}
        {...styles.handle({}, className)}
        {...props}
      >
        {children}
      </Box>
    );
  },
);

SortableHandle.displayName = "@optiaxiom/react/SortableHandle";
