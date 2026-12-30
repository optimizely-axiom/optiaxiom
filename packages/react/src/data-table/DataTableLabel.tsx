import { useId } from "@radix-ui/react-id";
import { forwardRef, useEffect } from "react";

import { Box, type BoxProps } from "../box";
import { useDataTableRowContext } from "./DataTableRowContext";

export type DataTableLabelProps = BoxProps;

/**
 * @group DataTable
 */
export const DataTableLabel = forwardRef<HTMLDivElement, DataTableLabelProps>(
  ({ id, ...props }, ref) => {
    const { onLabelMount } = useDataTableRowContext(
      "@optiaxiom/react/DataTableLabel",
    );
    const labelId = useId(id);

    useEffect(() => onLabelMount?.(labelId), [labelId, onLabelMount]);

    return <Box id={labelId} ref={ref} {...props} />;
  },
);

DataTableLabel.displayName = "@optiaxiom/react/DataTableLabel";
