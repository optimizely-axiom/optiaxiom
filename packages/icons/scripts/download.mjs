import { createHash } from "node:crypto";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const svgDir = resolve(root, "svg");
const customDir = resolve(root, "custom");
const srcDir = resolve(root, "src");

const BASE_URL =
  "https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsrounded";
const AXES = "wght300grad200";
const SIZE = 40;

/**
 * Custom SVGs take precedence over Material Symbols of the same name. An icon
 * without a `-fill.svg` renders the same in both states.
 */
function customSvgPath(svgFileName) {
  for (const name of [
    svgFileName,
    svgFileName.replace(/-fill\.svg$/, ".svg"),
  ]) {
    const path = resolve(customDir, name);
    if (existsSync(path)) {
      return path;
    }
  }
  return null;
}

async function main() {
  const iconsRaw = await readFile(resolve(root, "icons.json"), "utf-8");
  // Entries are either an alias list or an alias -> custom tags map; custom
  // tags are added on top of Google's metadata.
  const iconsMap = Object.fromEntries(
    Object.entries(JSON.parse(iconsRaw)).map(([icon, entry]) => [
      icon,
      Array.isArray(entry)
        ? Object.fromEntries(entry.map((alias) => [alias, []]))
        : entry,
    ]),
  );
  const icons = Object.keys(iconsMap);
  const iconsHash = createHash("sha256").update(iconsRaw).digest("hex");

  mkdirSync(svgDir, { recursive: true });

  const tasks = icons.flatMap((icon) => [
    {
      name: `${icon}-fill.svg`,
      url: `${BASE_URL}/${icon}/${AXES}fill1/${SIZE}px.svg`,
    },
    { name: `${icon}.svg`, url: `${BASE_URL}/${icon}/${AXES}/${SIZE}px.svg` },
  ]);

  console.log(`Downloading ${tasks.length} SVGs...`);

  const concurrency = 8;
  let completed = 0;
  let failed = 0;
  let retriesLeft = 3;

  async function downloadTask(task) {
    const filePath = resolve(svgDir, task.name);
    const customPath = customSvgPath(task.name);
    if (customPath) {
      copyFileSync(customPath, filePath);
      completed++;
      return;
    }
    if (existsSync(filePath)) {
      completed++;
      return;
    }
    try {
      const response = await fetch(task.url);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const svg = await response.text();
      if (!svg.includes("<svg")) {
        throw new Error("Invalid SVG response");
      }
      writeFileSync(filePath, svg);
      completed++;
    } catch (error) {
      if (retriesLeft > 0) {
        retriesLeft--;
        console.error(`\nRetrying: ${task.name} - ${error.message}`);
        await new Promise((r) => setTimeout(r, 1000));
        return downloadTask(task);
      }
      failed++;
      console.error(`\nFailed: ${task.name} - ${error.message}`);
    }
  }

  // Process in batches
  for (let i = 0; i < tasks.length; i += concurrency) {
    const batch = tasks.slice(i, i + concurrency);
    await Promise.all(batch.map(downloadTask));
    process.stdout.write(
      `\r  ${completed + failed}/${tasks.length} (${failed} failed)`,
    );
  }

  console.log(`\nDone. ${completed} downloaded, ${failed} failed.`);

  if (failed > 0) {
    process.exit(1);
  }

  // Collect icons that have _solid aliases (need fill sidecar)
  const needsFillSidecar = new Set();
  for (const [icon, aliases] of Object.entries(iconsMap)) {
    if (Object.keys(aliases).some((a) => a.endsWith("Solid"))) {
      needsFillSidecar.add(`${icon}-fill.svg`);
    }
  }

  // Generate svg/*.svg.d.ts sidecar files
  const baseIcons = tasks.filter((task) => !task.name.includes("-fill.svg"));
  const fillIcons = tasks.filter((task) => needsFillSidecar.has(task.name));
  for (const task of [...baseIcons, ...fillIcons]) {
    const componentName = svgToComponentName(task.name);
    writeFileSync(
      resolve(svgDir, `${task.name}.d.ts`),
      `import type { IconProps } from "../src/IconProps";\n` +
        `export const ${componentName}: IconProps;\n`,
    );
  }
  console.log(
    `Generated ${baseIcons.length + fillIcons.length} svg/*.svg.d.ts files`,
  );

  // Fetch icon metadata (tags) from Google — skip if tags.json exists and icons.json hasn't changed
  const tagsPath = resolve(root, "tags.json");
  let existingTags = {};
  let skipTags = false;
  if (existsSync(tagsPath)) {
    try {
      existingTags = JSON.parse(await readFile(tagsPath, "utf-8"));
      if (existingTags["//hash"] === iconsHash) {
        skipTags = true;
      }
    } catch {
      // tags.json is corrupt or unreadable — regenerate it
    }
  }

  if (skipTags) {
    console.log("tags.json is up to date, skipping metadata fetch.");
  } else if (process.env.CI) {
    // Refetching here would hide a missing tags.json regen behind Google's live metadata
    console.error(
      "tags.json is out of date with icons.json. Run `npm run build` in packages/icons and commit tags.json.",
    );
    process.exit(1);
  } else {
    console.log("Fetching icon metadata from Google Fonts...");
    const metadataRes = await fetch(
      "https://fonts.google.com/metadata/icons?key=material_symbols&incomplete=true",
    );
    const metadataText = await metadataRes.text();
    // Response starts with )]}\n which needs to be stripped
    const metadata = JSON.parse(metadataText.replace(/^\)]\}'\n/, ""));
    const tagMap = {
      "//": "Auto-generated by scripts/download.mjs - do not edit manually",
      "//hash": iconsHash,
    };
    const listed = new Set();
    for (const icon of metadata.icons) {
      if (!icons.includes(icon.name) || customSvgPath(`${icon.name}.svg`)) {
        continue;
      }
      listed.add(icon.name);
      for (const [alias, tags] of Object.entries(iconsMap[icon.name])) {
        tagMap[`Icon${alias}`] = [...new Set([...icon.tags, ...tags])].sort();
      }
    }
    // Google drops symbols from its metadata while still serving their SVGs,
    // so an icon it stops listing keeps the tags it had
    for (const icon of icons) {
      if (listed.has(icon) || customSvgPath(`${icon}.svg`)) {
        continue;
      }
      for (const [alias, tags] of Object.entries(iconsMap[icon])) {
        const kept = [
          ...new Set([...(existingTags[`Icon${alias}`] ?? []), ...tags]),
        ].sort();
        if (kept.length) {
          tagMap[`Icon${alias}`] = kept;
        }
      }
    }
    // Custom icons have no Google metadata, so only their icons.json tags apply
    for (const icon of icons.filter((icon) => customSvgPath(`${icon}.svg`))) {
      for (const [alias, tags] of Object.entries(iconsMap[icon])) {
        tagMap[`Icon${alias}`] = [...new Set(tags)].sort();
      }
    }
    writeFileSync(tagsPath, JSON.stringify(tagMap, null, 2) + "\n");
    console.log(
      `Generated tags.json with tags for ${Object.keys(tagMap).length - 2} icons`,
    );
  }

  // Generate src/index.ts (only base icons, filled variants are embedded)
  const indexExports = baseIcons
    .flatMap((task) => {
      const iconName = task.name.replace(/\.svg$/, "");
      const aliases = iconsMap[iconName];
      if (!aliases) {
        return [];
      }
      return Object.keys(aliases).map((alias) => {
        const svgFile = alias.endsWith("Solid")
          ? `${iconName}-fill.svg`
          : task.name;
        return `export { ${svgToComponentName(svgFile)} as Icon${alias} } from "../svg/${svgFile}";`;
      });
    })
    .sort((a, b) => {
      const pathA = a.match(/from "(.+)"/)?.[1] ?? "";
      const pathB = b.match(/from "(.+)"/)?.[1] ?? "";
      return pathA < pathB
        ? -1
        : pathA > pathB
          ? 1
          : a < b
            ? -1
            : a > b
              ? 1
              : 0;
    });

  writeFileSync(
    resolve(srcDir, "index.ts"),
    `// Auto-generated by scripts/download.mjs - do not edit manually\n\n${indexExports.join("\n")}\n`,
  );
  console.log("Generated src/index.ts");

  // Generate src/entries/*.ts, one per export, for the per-icon entry points
  const entriesDir = resolve(srcDir, "entries");
  rmSync(entriesDir, { force: true, recursive: true });
  mkdirSync(entriesDir);
  for (const statement of indexExports) {
    const name = statement.match(/ as (Icon\w+) /)[1];
    writeFileSync(
      resolve(entriesDir, `${name}.ts`),
      `// Auto-generated by scripts/download.mjs - do not edit manually\n\n${statement.replace('"../svg/', '"../../svg/')}\n`,
    );
  }
  console.log(`Generated src/entries for ${indexExports.length} icons`);
}

function svgToComponentName(svgFileName) {
  const name = svgFileName.replace(/\.svg$/, "").replace(/-fill$/, "_fill");

  const pascal = name
    .split("_")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join("");

  return `Icon${pascal}`;
}

main();
