"use client";

import * as Icons from "@optiaxiom/icons";
import {
  Box,
  Group,
  SearchInput,
  Switch,
  Text,
  TooltipContent,
  TooltipRoot,
  TooltipTrigger,
} from "@optiaxiom/react";
import { type ComponentType, useMemo, useRef, useState } from "react";

import tags from "../../../../packages/icons/tags.json";

import styles from "./IconGallery.module.css";

type IconComponent = ComponentType<{
  filled?: boolean;
  size?: number | string;
}>;

const iconEntries = Object.entries(tags)
  .filter(([key]) => !key.startsWith("//"))
  .map(([component, keywords]) => {
    const label = component
      .replace(/^Icon/, "")
      .replace(/([a-z\d])([A-Z])/g, "$1 $2")
      .replace(/([a-zA-Z])(\d)/g, "$1 $2")
      .replace(/(\d)([a-zA-Z])/g, "$1 $2");
    return {
      component,
      keywords: (keywords as string[]).join(" ").toLowerCase(),
      label,
      labelLower: label.toLowerCase(),
      name: component.replace(/^Icon/, "").toLowerCase(),
    };
  })
  .sort((a, b) => a.label.localeCompare(b.label));

export function IconGallery() {
  const [search, setSearch] = useState("");
  const [defaultFilled, setDefaultFilled] = useState(false);
  const [copiedIcon, setCopiedIcon] = useState<null | string>(null);
  const timerRef = useRef<number>();

  const filtered = useMemo(() => {
    if (!search) return iconEntries;
    return iconEntries
      .map((entry) => ({ entry, score: searchScore(entry, search) }))
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .map(({ entry }) => entry);
  }, [search]);

  const handleCopy = async (component: string) => {
    await navigator.clipboard.writeText(component);
    setCopiedIcon(component);
    clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setCopiedIcon(null);
    }, 2000);
  };

  return (
    <Group
      className={styles.IconGallery}
      // A list of icon names matches unrelated searches ("table", "search").
      data-pagefind-ignore
      flexDirection="column"
      gap="24"
      mt="16"
    >
      <Group gap="16">
        <SearchInput
          flex="1"
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search icons..."
          size="lg"
          value={search}
        />
        <Switch checked={defaultFilled} onCheckedChange={setDefaultFilled}>
          Filled
        </Switch>
      </Group>

      {filtered.length === 0 ? (
        <Box p="24">
          <Text color="fg.tertiary" textAlign="center">
            No icons found matching &ldquo;{search}&rdquo;
          </Text>
        </Box>
      ) : (
        <Group
          className={`${styles.scroll} ${styles.grid}`}
          flex="1"
          overflow="auto"
        >
          {filtered.map(({ component, label }) => (
            <IconCell
              component={component}
              copied={copiedIcon === component}
              defaultFilled={defaultFilled}
              key={component}
              label={label}
              onCopy={handleCopy}
            />
          ))}
        </Group>
      )}
    </Group>
  );
}

function IconCell({
  component,
  copied,
  defaultFilled,
  label,
  onCopy,
}: {
  component: string;
  copied: boolean;
  defaultFilled: boolean;
  label: string;
  onCopy: (component: string) => void;
}) {
  const Icon = (Icons as Record<string, IconComponent>)[component];
  const [hovered, setHovered] = useState(false);
  const filled = defaultFilled ? !hovered : hovered;

  return (
    <TooltipRoot open={copied}>
      <TooltipTrigger asChild onClick={() => onCopy(component)}>
        <Group
          alignItems="center"
          cursor="pointer"
          flexDirection="column"
          gap="16"
          onPointerOut={() => setHovered(false)}
          onPointerOver={() => setHovered(true)}
          px="8"
          py="16"
          rounded="md"
          transition="colors"
        >
          <style>{`
            @scope {
              :scope {
                height: 128px;

                &:hover {
                  background-color: var(--ax-colors-bg-tertiary);
                }
              }
            }
          `}</style>
          <Group gap="8">
            <Icon filled={filled} size="lg" />
          </Group>
          <Text color="fg.secondary" fontSize="md" textAlign="center">
            {label}
          </Text>
        </Group>
      </TooltipTrigger>
      <TooltipContent>Copied!</TooltipContent>
    </TooltipRoot>
  );
}

function searchScore(entry: (typeof iconEntries)[number], search: string) {
  // Match the export name typed with or without its `Icon` prefix and spaces.
  const name = search
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/^icon(?=.)/, "");
  if (entry.name === name) return 1;
  if (entry.name.startsWith(name)) return 0.9;
  if (entry.name.includes(name)) return 0.8;

  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  if (
    !words.every(
      (w) => entry.labelLower.includes(w) || entry.keywords.includes(w),
    )
  ) {
    return 0;
  }
  if (words.every((w) => entry.labelLower.includes(w))) return 0.7;
  return 0.5;
}
