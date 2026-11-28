import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

// Target directories and files to scan
const scanTargets = [
  path.join(rootDir, "content"),
  path.join(rootDir, "app"),
  path.join(rootDir, "components"),
  path.join(rootDir, "lib", "email.ts"),
];

/**
 * Explicit Allow-List for approved technical, layout, and instructional bracket patterns.
 * Everything outside this list is flagged as an unverified placeholder requiring owner resolution.
 */
export const ALLOW_LIST = [
  // Technical dev logging tags (server/node console only)
  "[MOCK_EMAIL]",
  "[EMAIL_ERROR]",
  "[WEBHOOK_WARNING]",
  "[ENV_WARN]",
  "[validate-env]",

  // Statutory grievance email subject instruction (owner approved legal format)
  "[short title]",

  // DOM accessibility focusable element querySelectors in CookieCustomiseModal
  "[href]",
  "[tabindex]",
];

function isTailwindOrCodeBracket(line, fullMatch, matchIndex) {
  // Check if preceded by CSS utility prefix like `focus:z-[100]` or `max-h-[30px]` or `bg-[#...]`
  const charBefore = matchIndex > 0 ? line[matchIndex - 1] : "";
  if (charBefore === "-" || charBefore === "#" || charBefore === ":") {
    return true;
  }
  // Check if followed by markdown link target e.g. `[text](url)`
  const matchEnd = matchIndex + fullMatch.length;
  if (line[matchEnd] === "(") {
    return true;
  }
  // Check if it's JS interpolation like `[${referenceId}]`
  if (fullMatch.includes("${")) {
    return true;
  }
  return false;
}

function isInsideQuotesOrText(line, matchIndex) {
  // Count quotes before matchIndex
  let singleQuotes = 0;
  let doubleQuotes = 0;
  let backticks = 0;
  let isEscaped = false;

  for (let i = 0; i < matchIndex; i++) {
    const char = line[i];
    if (char === "\\") {
      isEscaped = !isEscaped;
      continue;
    }
    if (!isEscaped) {
      if (char === "'") singleQuotes++;
      else if (char === '"') doubleQuotes++;
      else if (char === "`") backticks++;
    }
    isEscaped = false;
  }

  // Inside single, double, or backtick string
  if (singleQuotes % 2 === 1 || doubleQuotes % 2 === 1 || backticks % 2 === 1) {
    return true;
  }

  // Check if between JSX tags > ... <
  const lastOpenTag = line.lastIndexOf(">", matchIndex);
  const nextCloseTag = line.indexOf("<", matchIndex);
  if (lastOpenTag !== -1 && (nextCloseTag === -1 || nextCloseTag > lastOpenTag)) {
    return true;
  }

  return false;
}

function scanFile(filePath, placeholdersFound) {
  const relPath = path.relative(rootDir, filePath);
  const content = fs.readFileSync(filePath, "utf-8");
  const lines = content.split("\n");
  const isCode = /\.(ts|tsx|js|mjs)$/.test(filePath);

  lines.forEach((line, lineIdx) => {
    // Regex matching [WORDS / SYMBOLS] with at least 1 character
    const regex = /\[([A-Za-z0-9_\s\/-]+)\]/g;
    let match;
    while ((match = regex.exec(line)) !== null) {
      const fullMatch = match[0];
      const innerText = match[1].trim();

      // Skip empty brackets, single-digit array indices [0]-[9], or single letters [i]
      if (!innerText || /^[0-9]$/.test(innerText) || /^[a-z]$/.test(innerText)) {
        continue;
      }

      // Check if it is CSS arbitrary value, Markdown link, or JS syntax
      if (isTailwindOrCodeBracket(line, fullMatch, match.index)) {
        continue;
      }

      // If it's a code file, ensure it's inside quotes or JSX text (not JS syntax like [item.key] or useEffect [deps])
      if (isCode && !isInsideQuotesOrText(line, match.index)) {
        continue;
      }

      // Check against explicit allow-list
      if (ALLOW_LIST.includes(fullMatch)) {
        continue;
      }

      placeholdersFound.push({
        file: relPath,
        line: lineIdx + 1,
        placeholder: fullMatch,
        context: line.trim(),
      });
    }
  });
}

function traverseDirectory(dirPath, placeholdersFound) {
  if (!fs.existsSync(dirPath)) return;
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);

    if (entry.isDirectory()) {
      if (
        entry.name === "node_modules" ||
        entry.name === ".next" ||
        entry.name === ".git" ||
        entry.name === "assets-source"
      ) {
        continue;
      }
      traverseDirectory(fullPath, placeholdersFound);
    } else if (
      entry.isFile() &&
      /\.(ts|tsx|js|mjs|md)$/.test(entry.name) &&
      !entry.name.endsWith(".d.ts")
    ) {
      scanFile(fullPath, placeholdersFound);
    }
  }
}

console.log("🔍 Scanning content, routes, email templates, and components for [BRACKET] placeholders...");
console.log("📋 Explicit Allow-List Active:");
ALLOW_LIST.forEach((item) => console.log(`   • ${item}`));

const placeholdersFound = [];

for (const target of scanTargets) {
  if (fs.existsSync(target)) {
    const stat = fs.statSync(target);
    if (stat.isDirectory()) {
      traverseDirectory(target, placeholdersFound);
    } else if (stat.isFile()) {
      scanFile(target, placeholdersFound);
    }
  }
}

const isProduction =
  process.env.NODE_ENV === "production" || process.env.VERCEL_ENV === "production";
const allowPlaceholders = process.env.ALLOW_PLACEHOLDERS === "true";

if (placeholdersFound.length > 0) {
  console.log(`\n⚠️  Found ${placeholdersFound.length} unresolved [BRACKET] placeholder(s):`);
  placeholdersFound.forEach((p) => {
    console.log(`   • ${p.file}:${p.line} -> ${p.placeholder} (Context: "${p.context.slice(0, 80)}")`);
  });

  if (isProduction && !allowPlaceholders) {
    console.error(
      "\n❌ BUILD HALTED (Production Launch Gate): Unresolved placeholders detected in production mode without ALLOW_PLACEHOLDERS=true."
    );
    console.error(
      "   Action Required: Supply real owner/legal details, or temporarily set ALLOW_PLACEHOLDERS=true for staging preview.\n"
    );
    process.exit(1);
  } else {
    console.warn(
      `\nℹ️  ALLOW_PLACEHOLDERS=${allowPlaceholders} (isProduction=${isProduction}): Build will proceed for local testing.\n`
    );
    process.exit(0);
  }
} else {
  console.log("✅ Zero unallowed [BRACKET] placeholders detected across scanned routes, templates, and content. Production ready!\n");
  process.exit(0);
}
