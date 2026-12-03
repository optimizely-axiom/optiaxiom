import { type ComponentPropsWithoutRef, forwardRef } from "react";

import type { ExcludeProps } from "../utils";

import { Cover } from "../cover";
import { Radio } from "../radio";
import { useCardContext } from "./CardContext";

import * as styles from "./CardRadio.css";

export type CardRadioProps = ExcludeProps<
  ComponentPropsWithoutRef<typeof Radio>,
  "description"
>;

/**
 * Use inside a `RadioGroup` to turn each card into one option of a single-select picker. Clicking anywhere on the card selects it.
 *
 * @extends Radio
 * @group Card
 * @since 3.8.0
 */
export const CardRadio = forwardRef<HTMLInputElement, CardRadioProps>(
  ({ className, ...props }, ref) => {
    const { labelId } = useCardContext("@optiaxiom/react/CardRadio");

    return (
      <Cover asChild>
        <Radio
          aria-labelledby={props["aria-label"] ? undefined : labelId}
          ref={ref}
          {...styles.cardRadio({}, className)}
          {...props}
        />
      </Cover>
    );
  },
);

CardRadio.displayName = "@optiaxiom/react/CardRadio";
