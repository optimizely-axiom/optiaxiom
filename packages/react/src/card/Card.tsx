import { useId } from "@radix-ui/react-id";
import { forwardRef } from "react";

import { ActionsRoot } from "../actions";
import { type BoxProps } from "../box";
import { Group } from "../group";
import { CardProvider } from "./CardContext";

import * as styles from "./Card.css";

export type CardProps = BoxProps<"div">;

/**
 * Generic container for grouping related components together.
 *
 * @group Card
 * @since 1.6.0
 * @category container
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ children, className, ...props }, ref) => {
    const descriptionId = useId();
    const labelId = useId();

    return (
      <CardProvider descriptionId={descriptionId} labelId={labelId}>
        <ActionsRoot asChild>
          <Group ref={ref} {...styles.card({}, className)} {...props}>
            {children}
          </Group>
        </ActionsRoot>
      </CardProvider>
    );
  },
);

Card.displayName = "@optiaxiom/react/Card";
