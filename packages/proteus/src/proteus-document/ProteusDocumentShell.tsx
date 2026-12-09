import { IconArrowDown } from "@optiaxiom/icons/IconArrowDown";
import { Box } from "@optiaxiom/react/box";
import {
  Disclosure,
  DisclosureContent,
  DisclosureTrigger,
} from "@optiaxiom/react/disclosure";
import { Group } from "@optiaxiom/react/group";
import { Heading } from "@optiaxiom/react/heading";
import { Text } from "@optiaxiom/react/text";
import { Tooltip } from "@optiaxiom/react/tooltip";
import { useControllableState } from "@radix-ui/react-use-controllable-state";
import { get, set } from "jsonpointer";
import {
  type ComponentPropsWithoutRef,
  type FormEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

import type {
  ProteusEventHandler,
  ProteusPreviewFile,
  StructuredMessage,
} from "./schemas";

import { useEvent } from "../hooks";
import { downloadFile } from "../proteus-image/downloadFile";
import { useProteusScripts } from "../proteus-script/useProteusScripts";
import { isSafeUrl } from "./isSafeUrl";
import {
  ProteusDocumentProvider,
  type ProteusIconMap,
  type UploadFile,
  type UseResource,
} from "./ProteusDocumentContext";
import { resolveProteusValue } from "./resolveProteusValue";
import {
  resolveThemeOverride,
  type ThemeOverride,
} from "./resolveThemeOverride";

import * as styles from "./ProteusDocumentShell.css";

export type ProteusDocumentShellProps = {
  /**
   * Custom layout for the document. When given, it replaces the built-in
   * title, body and actions layout (e.g. so a host can render the document's
   * title and actions in its own title bar) while still sharing the
   * document's data, events, validity and pending state.
   */
  children?: ReactNode;
  /**
   * Whether block is collapsible
   */
  collapsible?: boolean;
  /**
   * Current form data
   */
  data?: Record<string, unknown>;
  /**
   * The Proteus document to render
   */
  element: ProteusDocument;
  /**
   * Map of icon name to React component. Referenced by `{ $type: "Icon", name }` elements.
   * If `name` is not in the map but starts with `http(s)://` or `data:`, it is
   * rendered as `<img src={name}>` instead.
   */
  icons?: ProteusIconMap;
  /**
   * Callback when a card action fires `{ action: "closeModal" }`. A host that
   * renders this document in the modal opened by `onRequestModal` closes it;
   * other hosts can leave it unset.
   */
  onCloseModal?: () => Promise<void> | void;
  /**
   * Callback when form fields change. Receives a functional updater
   * `(prev) => next` (the same shape React's `setState` accepts) so that
   * rapid successive mutations compose without losing writes. Pass a
   * `useState` setter directly, e.g. `onDataChange={setData}`.
   */
  onDataChange?: (
    updater: (prev: Record<string, unknown>) => Record<string, unknown>,
  ) => void;
  /**
   * Callback when user triggers a download action; receives the resolved URL(s).
   * When provided, the host is responsible for the actual download/zip.
   * Falls back to built-in window.open behaviour when absent.
   */
  onDownload?: (urls: string[]) => Promise<void> | void;
  /**
   * Callback when user triggers an edit file action; receives the file to
   * edit. The image carousel shows Edit only when this is set. Without it, an
   * `editFile` action does nothing, as `preview` does without `onPreview`.
   * Edit shows a spinner, and the document's other actions wait, until the
   * returned promise settles.
   */
  onEditFile?: (file: ProteusPreviewFile) => Promise<void> | void;
  /**
   * Callback when user clicks a Action button with interaction handler.
   *
   * `mode` tells the host who owns the state that follows the call: `"update"`
   * (the default when the document omits it) means the host persists the
   * response as the document's new state and handles the bookkeeping; `"read"`
   * means the guest owns it and decides itself when — or whether — to write
   * back (concurrent calls, ephemeral data, and so on).
   */
  onInteraction?: (
    name: string,
    params?: Record<string, unknown>,
    mode?: "read" | "update",
  ) => Promise<unknown> | unknown;
  /**
   * Callback when user sends a message action. The payload may be a plain
   * string or a structured object (parts + optional files), depending on
   * what the document declares for `Action.onClick.message`.
   */
  onMessage?: (message: string | StructuredMessage) => Promise<void> | void;
  /**
   * Callback when user clicks a link (`openLink` action); receives `{ url }`.
   * When provided, the host is responsible for navigation — useful for
   * embedded shells (MCP widgets, sandboxed iframes, native hosts) where
   * `window.open` is blocked or would open in the wrong frame.
   * Falls back to `window.open(url, "_blank", "noopener,noreferrer")` when absent.
   */
  onOpenLink?: (params: {
    /**
     * The URL to open. Already validated by `isSafeUrl` (http/https only).
     */
    url: string;
  }) => Promise<void> | void;
  /**
   * Callback when user triggers a preview action.
   * Receives the file object to preview.
   */
  onPreview?: (file: ProteusPreviewFile) => Promise<void> | void;
  /**
   * Callback when a card action fires `{ action: "requestModal" }`. The host
   * opens a canvas-style modal that renders the named `resource` (a bare
   * `ui://...` URI of the same tool provider) with `params` as the render
   * data context. `params` is opaque to the provider — it is used only on
   * the client to render the resource template.
   */
  onRequestModal?: (payload: {
    /**
     * Render data context passed to the resource template. Values are already
     * resolved through the usual ProteusExpression pipeline before dispatch.
     */
    params?: Record<string, unknown>;
    /**
     * Bare `ui://...` URI of a named resource of the same tool provider.
     */
    resource: string;
  }) => Promise<void> | void;
  /**
   * Callback when an analytics event is fired
   */
  onTrack?: (event: string, properties: Record<string, string>) => void;
  /**
   * Async upload callback used by FileUpload elements. Receives a File and
   * resolves to a metadata object the document writes into form data.
   */
  onUpload?: UploadFile;
  /**
   * Whether form is readonly
   */
  readOnly?: boolean;
  /**
   * If true, the renderer will throw an error if the provided document is invalid. Otherwise, it will fail silently and render nothing.
   */
  strict?: boolean;
  /**
   * Re-skin this document by overriding Axiom design tokens for its subtree.
   * Accepts a partial of the `theme` contract — any subset of any category
   * (`colors`, `spacing`, `borderRadius`, …). Only the tokens you provide are
   * overridden; everything else inherits the ambient theme. The overrides are
   * applied as scoped CSS variables on the document's root element, so they
   * affect this document only and never leak to the rest of the page.
   *
   * @example
   * themeOverride={{ colors: { "bg.default": "#1a1a2e", "fg.default": "#e0e0ff" } }}
   */
  themeOverride?: ThemeOverride;
  /**
   * Hook to resolve a resource URI to HTML content for Bridge elements
   */
  useResource?: UseResource;
} & Pick<
  ComponentPropsWithoutRef<typeof Disclosure>,
  "defaultOpen" | "onOpenChange" | "open"
>;

type ProteusDocument = {
  actions?: ReactNode;
  appearance?: "default" | "inline" | Record<string, unknown>;
  appIcon?: string;
  appName?: string;
  blocking?: boolean;
  body: ReactNode;
  compact?: boolean;
  scripts?: Record<string, string>;
  subtitle?: ReactNode;
  title?: ReactNode;
  titleIcon?: string;
};

export function ProteusDocumentShell({
  children,
  collapsible: collapsibleProp,
  data = {},
  defaultOpen = true,
  element,
  icons,
  onCloseModal,
  onDataChange,
  onDownload,
  onEditFile,
  onInteraction,
  onMessage,
  onOpenChange,
  onOpenLink,
  onPreview,
  onRequestModal,
  onTrack,
  onUpload,
  open: openProp,
  readOnly = false,
  strict,
  themeOverride,
  useResource,
}: ProteusDocumentShellProps) {
  const [valid, setValid] = useState(false);
  const formRef = useRef<HTMLFormElement | null>(null);
  useEffect(() => {
    if (formRef.current) {
      setValid(formRef.current.checkValidity());
    }
  }, []);

  // Only one action at a time: while an action's event is in flight every
  // other action in the document is disabled, so a pending "Delete" cannot be
  // raced by a "Cancel" click (or the other way around).
  const [pendingAction, setPendingAction] = useState<string | undefined>(
    undefined,
  );

  const [open, setOpen] = useControllableState({
    defaultProp: defaultOpen,
    onChange: onOpenChange,
    prop: openProp,
  });

  const bodyRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const node = bodyRef.current;
    if (!node) return;

    const update = () => {
      if (node.scrollHeight - node.scrollTop - node.clientHeight > 1) {
        node.dataset.canScroll = "";
      } else {
        delete node.dataset.canScroll;
      }
    };

    const observer =
      typeof ResizeObserver === "undefined"
        ? undefined
        : new ResizeObserver(update);
    observer?.observe(node);
    node.addEventListener("scroll", update, { passive: true });
    return () => {
      observer?.disconnect();
      node.removeEventListener("scroll", update);
    };
  }, []);

  const appearance = resolveProteusValue(element.appearance, data, "", []);
  const inline = appearance === "inline";
  const collapsible = collapsibleProp && element.appName;
  const Trigger = collapsible ? DisclosureTrigger : Box;
  // Without an `appName` header there is no shell trigger, so the body owns
  // the collapse and the shell content stays mounted.
  const bodyCollapsible = collapsibleProp && !element.appName && !inline;
  const Content = bodyCollapsible ? Group : DisclosureContent;

  const onEvent = useEvent(async (event: ProteusEventHandler) => {
    if ("interaction" in event) {
      return await onInteraction?.(
        event.interaction,
        event.params,
        event.mode ?? "update",
      );
    } else if ("message" in event) {
      await onMessage?.(event.message);
    } else if ("script" in event) {
      return await runScript(event.script, event.params);
    } else if (event.action === "download") {
      const urls: string[] = [];
      if (typeof event.url === "string") {
        urls.push(event.url);
      } else if (Array.isArray(event.url)) {
        for (const u of event.url) {
          if (typeof u !== "string") {
            throw new Error("Invalid URL in download array");
          }
          urls.push(u);
        }
      } else {
        throw new Error("Invalid URL for download action");
      }
      for (const u of urls) {
        if (!isSafeUrl(u)) {
          if (strict) {
            throw new Error(`download: unsafe URL "${u}"`);
          }
          return;
        }
      }
      if (onDownload) {
        await onDownload(urls);
      } else {
        await Promise.all(urls.map((u) => downloadFile(u)));
      }
    } else if (event.action === "openLink") {
      if (isSafeUrl(event.url)) {
        if (onOpenLink) {
          await onOpenLink({ url: event.url });
        } else {
          window.open(event.url, "_blank", "noopener,noreferrer");
        }
      } else if (strict) {
        throw new Error(`openLink: unsafe URL "${String(event.url)}"`);
      }
    } else if (event.action === "editFile") {
      await onEditFile?.(event.file);
    } else if (event.action === "preview") {
      await onPreview?.(event.file);
    } else if (event.action === "closeModal") {
      await onCloseModal?.();
    } else if (event.action === "requestModal") {
      await onRequestModal?.({
        params: event.params,
        resource: event.resource,
      });
    } else if (event.action === "pushValue") {
      // `path` arrives already resolved to an absolute pointer by the
      // firing component (which owns the positional Map context).
      const { path, value } = event;
      onDataChange?.((prev) => {
        const next = structuredClone(prev);
        const current = get(next, path);
        if (current !== undefined && !Array.isArray(current)) {
          if (strict) {
            throw new Error(`pushValue: expected array at "${path}"`);
          }
          return prev;
        }
        set(next, path, [...((current as unknown[]) ?? []), value]);
        return next;
      });
    } else if (event.action === "removeValue") {
      const { path } = event;
      const slash = path.lastIndexOf("/");
      const parent = slash > 0 ? path.slice(0, slash) : "";
      const index = Number(path.slice(slash + 1));
      if (!parent || !Number.isInteger(index)) {
        if (strict) {
          throw new Error(`removeValue: "${path}" is not an array index`);
        }
        return;
      }
      onDataChange?.((prev) => {
        const next = structuredClone(prev);
        const arr = get(next, parent);
        if (!Array.isArray(arr)) {
          if (strict) {
            throw new Error(`removeValue: "${parent}" is not an array`);
          }
          return prev;
        }
        set(
          next,
          parent,
          arr.filter((_, i) => i !== index),
        );
        return next;
      });
    } else if (event.action === "setValue") {
      // Writes `value` at `path`, replacing whatever is there — the same
      // pointer write field inputs perform on every keystroke.
      const { path, value } = event;
      onDataChange?.((prev) => {
        const next = structuredClone(prev);
        set(next, path, value);
        return next;
      });
    }
    return;
  });

  // Events a script emits are re-dispatched through the same `onEvent`, so
  // scripts can only trigger the existing Proteus events (no new capabilities).
  const runScript = useProteusScripts({
    data,
    onEmit: onEvent,
    scripts: element.scripts,
  });

  // Resolved token overrides, applied as scoped CSS variables on the outer
  // Disclosure so they cascade to this document only (and to the Disclosure's
  // own token-driven styling). `undefined` when nothing is overridden.
  const themeVars = resolveThemeOverride(themeOverride);

  const formProps = {
    onChange: (event: FormEvent<HTMLFormElement>) => {
      const form = event.currentTarget;
      setTimeout(() => {
        setValid(form.checkValidity());
      });
    },
    onSubmit: (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
    },
    ref: formRef,
  };

  return (
    <ProteusDocumentProvider
      canEditFile={!!onEditFile}
      collapsible={bodyCollapsible}
      data={data}
      icons={icons}
      onDataChange={useEvent((path: string, value: unknown) => {
        onDataChange?.((prev) => {
          const next = structuredClone(prev);
          set(next, path, value);
          return next;
        });
      })}
      onEvent={onEvent}
      onTrack={useEvent((event: string, properties: Record<string, string>) => {
        onTrack?.(event, properties);
      })}
      onUpload={onUpload}
      pendingAction={pendingAction}
      readOnly={readOnly}
      setPendingAction={setPendingAction}
      strict={strict}
      useResource={useResource}
      valid={valid}
    >
      {children ? (
        <form style={themeVars} {...formProps}>
          {children}
        </form>
      ) : (
        <Disclosure
          bg={inline ? undefined : "bg.default"}
          border={inline ? undefined : "1"}
          borderColor={inline ? undefined : "border.tertiary"}
          onOpenChange={setOpen}
          open={open}
          p={inline ? undefined : "20"}
          rounded={inline ? undefined : "xl"}
          style={themeVars}
        >
          {!inline && element.appName && (
            <Trigger
              py="0"
              {...(collapsible ? { chevronPosition: "end" } : {})}
            >
              <Group fontSize="sm" gap="8">
                <Box
                  asChild
                  bg={element.appIcon ? undefined : "bg.accent.subtle"}
                  flex="none"
                  rounded="xs"
                  size="20"
                >
                  {element.appIcon ? (
                    <img alt="" src={element.appIcon} />
                  ) : (
                    <div />
                  )}
                </Box>
                <Text fontWeight="500">{element.appName}</Text>
                {!open && (
                  <Text color="fg.secondary" lineClamp="1">
                    {element.title}
                  </Text>
                )}
              </Group>
            </Trigger>
          )}
          <Content
            alignItems="stretch"
            display="flex"
            flexDirection="column"
            gap="16"
            pb="0"
            pt={element.appName ? "16" : "0"}
          >
            {!inline && element.title && (
              <Group
                alignItems={element.titleIcon ? "start" : undefined}
                bg={element.titleIcon ? "bg.page" : "transparent"}
                gap="12"
                p={element.titleIcon ? "12" : undefined}
                rounded="lg"
              >
                {element.titleIcon && (
                  <Group
                    bg="bg.accent.subtle"
                    flex="none"
                    justifyContent="center"
                    rounded="lg"
                    size="md"
                  >
                    <Box asChild>
                      <img alt="" src={element.titleIcon} />
                    </Box>
                  </Group>
                )}
                <Group flex="1" flexDirection="column" gap="4">
                  <Heading asChild level="4" lineClamp="2">
                    <h2>{element.title}</h2>
                  </Heading>
                  {!!element.subtitle && (
                    <Tooltip auto content={element.subtitle}>
                      <Text color="fg.secondary" lineClamp="2">
                        {element.subtitle}
                      </Text>
                    </Tooltip>
                  )}
                </Group>
              </Group>
            )}
            <Group asChild flexDirection="column" gap="16">
              <form {...formProps}>
                <Group
                  ref={element.compact ? bodyRef : undefined}
                  {...styles.body({ truncate: element.compact })}
                >
                  {element.body}
                  {element.compact && (
                    <Box {...styles.scrollIndicator()}>
                      <IconArrowDown />
                    </Box>
                  )}
                </Group>
                {element.actions && !readOnly && (
                  <Group gap="16" justifyContent="end" w="full">
                    {element.actions}
                  </Group>
                )}
              </form>
            </Group>
          </Content>
        </Disclosure>
      )}
    </ProteusDocumentProvider>
  );
}

ProteusDocumentShell.displayName = "@optiaxiom/proteus/ProteusDocumentShell";
