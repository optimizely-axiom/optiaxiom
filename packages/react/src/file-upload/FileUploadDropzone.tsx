import { IconUpload } from "@optiaxiom/icons/IconUpload";
import { useComposedRefs } from "@radix-ui/react-compose-refs";
import { forwardRef, useRef, useState } from "react";

import { type BoxProps } from "../box";
import { Group } from "../group";
import { Icon } from "../icon";
import { useMessages } from "../locale";
import { Text } from "../text";
import { VisuallyHidden } from "../visually-hidden";
import { useFileUploadContext } from "./FileUploadContext";
import { FileUploadTrigger } from "./FileUploadTrigger";
import { useContainerSize } from "./useContainerSize";
import { useDraggingOverBody } from "./useDraggingOverBody";
import { useFileUploadDragging } from "./useFileUploadDragging";
import { useFileUploadDrop } from "./useFileUploadDrop";
import { useStickyPosition } from "./useStickyPosition";

import * as styles from "./FileUploadDropzone.css";

export type FileUploadDropzoneProps = BoxProps<
  "div",
  {
    /**
     * Add secondary text after the primary label.
     */
    description?: string;
    /**
     * The label of the dropzone. The default is translated for the
     * `AxiomProvider` locale.
     *
     * @default Drag and drop files here
     */
    label?: string;
    /**
     * Whether to place the dropzone as an overlay fully covering the parent
     * container and only visible when user is dragging a file into the browser.
     */
    overlay?: boolean;
  }
>;

/**
 * @group FileUpload
 */
export const FileUploadDropzone = forwardRef<
  HTMLDivElement,
  FileUploadDropzoneProps
>(
  (
    {
      children,
      className,
      description,
      label: labelProp,
      overlay = false,
      ...props
    },
    outerRef,
  ) => {
    const { accept, disabled, inputRef, onFilesDrop } = useFileUploadContext(
      "@optiaxiom/react/FileUploadDropzone",
    );

    const [isDragging, setIsDragging] = useState(false);
    const messages = useMessages();
    const label = labelProp ?? messages["Drag and drop files here"];
    const isDraggingOverBody = useDraggingOverBody();

    const innerRef = useRef<HTMLDivElement>(null);
    useStickyPosition(innerRef, overlay && isDraggingOverBody);

    const size = useContainerSize(innerRef) ?? 0;

    return (
      <Group
        fontSize={size > 448 ? "lg" : "md"}
        ref={useComposedRefs(innerRef, outerRef)}
        {...styles.dropzone(
          {
            drag: isDragging,
            hidden: overlay && !isDraggingOverBody,
            overlay,
          },
          className,
        )}
        {...useFileUploadDrop(useFileUploadDragging(props, setIsDragging))}
      >
        <VisuallyHidden asChild>
          <input
            accept={accept}
            aria-description={description}
            aria-label={label}
            disabled={disabled}
            multiple
            onChange={(event) => {
              onFilesDrop?.([...(event.target.files || [])]);
              event.target.value = "";
            }}
            ref={inputRef}
            type="file"
          />
        </VisuallyHidden>
        <Group {...styles.label({ disabled })}>
          <Icon asChild color="fg.secondary" h={size > 448 ? "lg" : "sm"}>
            <IconUpload />
          </Icon>
          <Text>{label}</Text>
          {description && <Text color="fg.tertiary">{description}</Text>}
        </Group>
        {!overlay && (children ?? <FileUploadTrigger />)}
      </Group>
    );
  },
);

FileUploadDropzone.displayName = "@optiaxiom/react/FileUploadDropzone";
