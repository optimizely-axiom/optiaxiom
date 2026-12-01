import { IconBold } from "@optiaxiom/icons/IconBold";
import { IconItalic } from "@optiaxiom/icons/IconItalic";
import { IconLink } from "@optiaxiom/icons/IconLink";
import { IconList } from "@optiaxiom/icons/IconList";
import { IconListOl } from "@optiaxiom/icons/IconListOl";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import { Table } from "@tiptap/extension-table";
import { TableCell } from "@tiptap/extension-table-cell";
import { TableHeader } from "@tiptap/extension-table-header";
import { TableRow } from "@tiptap/extension-table-row";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { forwardRef, useEffect } from "react";

import { Box, type BoxProps } from "../box";
import { Group } from "../group";
import { useMessages } from "../locale";
import { ToggleButton } from "../toggle-button";
import { Tooltip } from "../tooltip";

import * as styles from "./RichTextEditor.css";

export type RichTextEditorProps = BoxProps<
  "div",
  {
    /**
     * Initial uncontrolled HTML content.
     */
    defaultValue?: string;
    /**
     * Name of the form control element. Used by form-data integrations.
     */
    name?: string;
    /**
     * Called when the editor content changes. Receives the new HTML string.
     */
    onValueChange?: (value: string) => void;
    /**
     * Placeholder text shown when the editor is empty.
     */
    placeholder?: string;
    /**
     * Whether the editor is read-only.
     */
    readOnly?: boolean;
    /**
     * Controlled HTML content. Pair with `onValueChange`.
     */
    value?: string;
  }
>;

/**
 * Rich text editor with a toolbar for basic formatting (bold, italic, lists, links).
 *
 * @category form
 * @experimental
 * @since 1.10.0
 */
export const RichTextEditor = forwardRef<HTMLDivElement, RichTextEditorProps>(
  (
    {
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledBy,
      className,
      defaultValue,
      onValueChange,
      placeholder,
      readOnly,
      value,
      ...props
    },
    ref,
  ) => {
    const messages = useMessages();
    const editor = useEditor({
      content: value ?? defaultValue ?? "",
      editable: !readOnly,
      editorProps: {
        attributes: {
          role: "textbox",
          ...(ariaLabelledBy
            ? { "aria-labelledby": ariaLabelledBy }
            : { "aria-label": ariaLabel ?? messages["Rich text editor"] }),
        },
      },
      extensions: [
        StarterKit,
        Link.configure({ openOnClick: false }),
        Placeholder.configure({ placeholder: placeholder ?? "" }),
        Table.configure({ resizable: false }),
        TableRow,
        TableHeader,
        TableCell,
      ],
      onUpdate: ({ editor }) => {
        onValueChange?.(editor.getHTML());
      },
    });

    useEffect(() => {
      if (editor && editor.isEditable === readOnly) {
        editor.setEditable(!readOnly);
      }
    }, [editor, readOnly]);

    useEffect(() => {
      if (editor && value !== undefined && value !== editor.getHTML()) {
        editor.commands.setContent(value, false);
      }
    }, [editor, value]);

    if (!editor) {
      return null;
    }

    const setLink = () => {
      const previous = editor.getAttributes("link").href as string | undefined;
      const url = window.prompt("Enter URL", previous ?? "");
      if (url === null) {
        return;
      }
      if (url === "") {
        editor.chain().focus().extendMarkRange("link").unsetLink().run();
        return;
      }
      editor
        .chain()
        .focus()
        .extendMarkRange("link")
        .setLink({ href: url })
        .run();
    };

    return (
      <Box ref={ref} {...styles.editor({}, className)} {...props}>
        {!readOnly && (
          <Group {...styles.toolbar()}>
            <Tooltip content={messages["Bold"]}>
              <ToggleButton
                appearance="subtle"
                aria-label={messages["Bold"]}
                icon={<IconBold />}
                onPressedChange={() =>
                  editor.chain().focus().toggleBold().run()
                }
                pressed={editor.isActive("bold")}
                size="sm"
              />
            </Tooltip>
            <Tooltip content={messages["Italic"]}>
              <ToggleButton
                appearance="subtle"
                aria-label={messages["Italic"]}
                icon={<IconItalic />}
                onPressedChange={() =>
                  editor.chain().focus().toggleItalic().run()
                }
                pressed={editor.isActive("italic")}
                size="sm"
              />
            </Tooltip>
            <Tooltip content={messages["Bullet list"]}>
              <ToggleButton
                appearance="subtle"
                aria-label={messages["Bullet list"]}
                icon={<IconList />}
                onPressedChange={() =>
                  editor.chain().focus().toggleBulletList().run()
                }
                pressed={editor.isActive("bulletList")}
                size="sm"
              />
            </Tooltip>
            <Tooltip content={messages["Numbered list"]}>
              <ToggleButton
                appearance="subtle"
                aria-label={messages["Numbered list"]}
                icon={<IconListOl />}
                onPressedChange={() =>
                  editor.chain().focus().toggleOrderedList().run()
                }
                pressed={editor.isActive("orderedList")}
                size="sm"
              />
            </Tooltip>
            <Tooltip content={messages["Link"]}>
              <ToggleButton
                appearance="subtle"
                aria-label={messages["Link"]}
                icon={<IconLink />}
                onClick={setLink}
                pressed={editor.isActive("link")}
                size="sm"
              />
            </Tooltip>
          </Group>
        )}
        <EditorContent editor={editor} />
      </Box>
    );
  },
);

RichTextEditor.displayName = "@optiaxiom/react/RichTextEditor";
