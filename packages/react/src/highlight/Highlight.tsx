import { forwardRef, Fragment, type ReactElement, type ReactNode } from "react";

import { Box, type BoxProps } from "../box";
import { useHighlightedChunks } from "./useHighlightedChunks";

import * as styles from "./Highlight.css";

export type HighlightProps = BoxProps<
  "div",
  {
    children?: (chunk: ReactElement) => ReactNode;
    /**
     * The string content to display and highlight terms.
     */
    content?: string;
    /**
     * The query terms to highlight in the text.
     */
    query?: RegExp | RegExp[] | string | string[];
  }
>;

/**
 * Highlight query terms within text content.
 *
 * @category data-display
 * @experimental
 */
export const Highlight = forwardRef<HTMLDivElement, HighlightProps>(
  ({ children = (chunk) => chunk, content, query, ...props }, ref) => {
    const chunks = useHighlightedChunks(content || "", query);

    return (
      <Box ref={ref} {...props}>
        {chunks.map(({ chunk, highlighted }, index) => (
          <Fragment key={index}>
            {highlighted
              ? children(
                  <Box asChild {...styles.mark()}>
                    <mark>{chunk}</mark>
                  </Box>,
                )
              : chunk}
          </Fragment>
        ))}
      </Box>
    );
  },
);

Highlight.displayName = "@optiaxiom/react/Highlight";
