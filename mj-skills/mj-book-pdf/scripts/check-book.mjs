import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

const requiredKeys = ["part", "partEn", "number", "title", "enTitle", "summary", "sources"];

async function main() {
  const targetDir = process.argv[2];
  if (!targetDir) {
    console.error("Usage: node check-book.mjs <chapters-dir>");
    process.exit(1);
  }

  const dir = path.resolve(targetDir);
  const files = (await fs.readdir(dir))
    .filter((entry) => entry.endsWith(".md"))
    .sort((a, b) => a.localeCompare(b, "en"));

  const issues = [];
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const raw = await fs.readFile(fullPath, "utf8");
    const { data, content } = matter(raw);

    for (const key of requiredKeys) {
      if (!(key in data)) {
        issues.push(`${file}: missing frontmatter key "${key}"`);
      }
    }

    if (typeof data.summary === "string" && data.summary.trim().length < 12) {
      issues.push(`${file}: summary looks too short`);
    }

    if (!Array.isArray(data.sources) || data.sources.length === 0) {
      issues.push(`${file}: sources missing or empty`);
    } else {
      for (const source of data.sources) {
        const validObject = source && typeof source === "object" && "label" in source && "url" in source;
        const validString = typeof source === "string" && source.length > 0;
        if (!validObject && !validString) {
          issues.push(`${file}: invalid source entry`);
        }
      }
    }

    if (!content.includes("### ")) {
      issues.push(`${file}: no ### subheads found`);
    }
  }

  if (issues.length > 0) {
    console.error("Book check failed:\n");
    for (const issue of issues) {
      console.error(`- ${issue}`);
    }
    process.exit(1);
  }

  console.log(`Checked ${files.length} chapter files in ${dir}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
