import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { chromium } from "playwright";

function usage() {
  console.error("Usage: node build-book.mjs <manifest.json> [--html-only]");
  process.exit(1);
}

function slugify(input) {
  return String(input)
    .toLowerCase()
    .replace(/[`~!@#$%^&*()+=?.,/:[\]{}|\\'"<>]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function escapeHtml(input) {
  return String(input)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function preprocessMarkdown(markdown, chapter) {
  return markdown
    .split(/\r?\n/)
    .map((line) => {
      const match = line.match(/^###\s+(.+)$/);
      if (!match) {
        return line;
      }
      const text = match[1].trim();
      const id = slugify(`${chapter.number}-${text}`);
      return `<h3 id="${id}">${escapeHtml(text)}</h3>`;
    })
    .join("\n");
}

function decorateHtml(html) {
  return html
    .replace(/<blockquote>\s*<p>核心建议：/g, '<blockquote class="callout callout-core"><p><strong>核心建议：</strong>')
    .replace(/<blockquote>\s*<p>注意：/g, '<blockquote class="callout callout-note"><p><strong>注意：</strong>')
    .replace(/<blockquote>\s*<p>误区：/g, '<blockquote class="callout callout-warning"><p><strong>误区：</strong>');
}

function extractSectionHeadings(markdown, chapter) {
  return markdown
    .split(/\r?\n/)
    .map((line) => line.match(/^###\s+(.+)$/))
    .filter(Boolean)
    .map((match) => {
      const text = match[1].trim();
      return {
        id: slugify(`${chapter.number}-${text}`),
        text,
      };
    });
}

function chapterHtml(chapter, partChanged) {
  const normalizedSources = Array.isArray(chapter.sources)
    ? chapter.sources.map((item) => {
        if (typeof item === "string") {
          return { label: item, url: item };
        }
        return item;
      })
    : [];

  const sourceHtml = Array.isArray(chapter.sources) && chapter.sources.length
    ? `
      <aside class="source-box">
        <h4>本章依据</h4>
        <ul>
          ${normalizedSources
            .map((item) => `<li><a href="${item.url}">${escapeHtml(item.label)}</a></li>`)
            .join("")}
        </ul>
      </aside>
    `
    : "";

  return `
    <section class="chapter" id="chapter-${chapter.number}">
      ${partChanged ? `<div class="part-badge">${escapeHtml(chapter.part)} · ${escapeHtml(chapter.partEn || "")}</div>` : ""}
      <header class="chapter-head">
        <h2><span class="chapter-number">${escapeHtml(chapter.number)}</span>${escapeHtml(chapter.title)}</h2>
        ${chapter.enTitle ? `<p class="chapter-en">${escapeHtml(chapter.enTitle)}</p>` : ""}
        ${chapter.summary ? `<p class="chapter-summary">${escapeHtml(chapter.summary)}</p>` : ""}
      </header>
      <div class="chapter-body">
        ${chapter.html}
      </div>
      ${sourceHtml}
    </section>
  `;
}

function buildToc(chapters) {
  const groups = [];
  for (const chapter of chapters) {
    const current = groups[groups.length - 1];
    if (!current || current.part !== chapter.part || current.partEn !== chapter.partEn) {
      groups.push({
        part: chapter.part,
        partEn: chapter.partEn,
        items: [],
      });
    }
    groups[groups.length - 1].items.push(chapter);
  }

  return groups
    .map(
      (group) => `
        <section class="toc-part">
          <div class="toc-part-title">${escapeHtml(group.part)} · ${escapeHtml(group.partEn || "")}</div>
          ${group.items
            .map(
              (chapter) => `
                <div class="toc-item">
                  <div class="toc-item-number">${escapeHtml(chapter.number)}</div>
                  <div class="toc-item-title">
                    <span class="zh">${escapeHtml(chapter.title)}</span>
                    ${chapter.enTitle ? `<span class="en">${escapeHtml(chapter.enTitle)}</span>` : ""}
                  </div>
                </div>
              `,
            )
            .join("")}
        </section>
      `,
    )
    .join("");
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 0) {
    usage();
  }

  const manifestPath = path.resolve(args[0]);
  const htmlOnly = args.includes("--html-only");
  const manifestDir = path.dirname(manifestPath);
  const manifest = JSON.parse(await fs.readFile(manifestPath, "utf8"));
  const cssPath = path.resolve(manifest.css || "mj-skills/mj-book-pdf/assets/book.css");
  const css = await fs.readFile(cssPath, "utf8");

  let chapterPaths = manifest.chapters || [];
  if ((!chapterPaths || chapterPaths.length === 0) && manifest.chaptersDir) {
    const chaptersDir = path.resolve(manifestDir, manifest.chaptersDir);
    const entries = await fs.readdir(chaptersDir);
    chapterPaths = entries
      .filter((entry) => entry.endsWith(".md"))
      .sort((a, b) => a.localeCompare(b, "en"))
      .map((entry) => path.join(manifest.chaptersDir, entry));
  }

  const chapters = [];
  for (const relativePath of chapterPaths) {
    const chapterPath = path.resolve(manifestDir, relativePath);
    const raw = await fs.readFile(chapterPath, "utf8");
    const { data, content } = matter(raw);
    const processed = preprocessMarkdown(content, data);
    const html = decorateHtml(marked.parse(processed));
    chapters.push({
      ...data,
      path: chapterPath,
      html,
      headings: extractSectionHeadings(content, data),
    });
  }

  let lastPart = null;
  const chapterMarkup = chapters
    .map((chapter) => {
      const partChanged = lastPart !== chapter.part;
      lastPart = chapter.part;
      return chapterHtml(chapter, partChanged);
    })
    .join("\n");

  const authorLinks = (manifest.authorLinks || [])
    .map((item) => `<a href="${item.url}">${escapeHtml(item.label)}</a>`)
    .join(" <span>·</span> ");

  const html = `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(manifest.title)}</title>
    <style>${css}</style>
  </head>
  <body>
    <main class="book-shell">
      <section class="cover">
        <div class="cover-bars">
          <span class="bar-main"></span>
          <span class="bar-sub"></span>
        </div>
        <div class="cover-ribbon">${escapeHtml(manifest.ribbon)}</div>
        <h1 class="cover-title">
          <span>${escapeHtml(manifest.titleMain)}</span>
          <span class="zh">${escapeHtml(manifest.titleSub)}</span>
        </h1>
        <p class="cover-deck">${escapeHtml(manifest.deck)}</p>
        <p class="cover-deck-en">${escapeHtml(manifest.deckEn)}</p>
        <div class="cover-divider"></div>
        <dl class="meta-grid">
          <div class="meta-row">
            <dt>信息来源</dt>
            <dd>${escapeHtml(manifest.sourceLine)}</dd>
          </div>
          <div class="meta-row">
            <dt>文档版本</dt>
            <dd>${escapeHtml(manifest.version)}</dd>
          </div>
          <div class="meta-row">
            <dt>适用范围</dt>
            <dd>${escapeHtml(manifest.scopeLine)}</dd>
          </div>
          <div class="meta-row">
            <dt>发布日期</dt>
            <dd>${escapeHtml(manifest.publishedAt)}</dd>
          </div>
          <div class="meta-row">
            <dt>涵盖内容</dt>
            <dd>${escapeHtml(manifest.coverageLine)}</dd>
          </div>
        </dl>
        <div class="author-block">
          <div class="author-name">${escapeHtml(manifest.author)}</div>
          <div class="author-links">${authorLinks}</div>
        </div>
        <div class="cover-note">${escapeHtml(manifest.note)}</div>
        <p class="cover-footnote">${escapeHtml(manifest.creditLine)}</p>
      </section>

      <section class="toc">
        <h2>${escapeHtml(manifest.tocTitle || "目录")}</h2>
        <p class="toc-subtitle">${escapeHtml(manifest.tocTitleEn || "Table of Contents")}</p>
        ${buildToc(chapters)}
      </section>

      ${chapterMarkup}

      <section class="end-note">
        <h2>${escapeHtml(manifest.endNoteTitle || "下一步")}</h2>
        <p>${escapeHtml(manifest.endNoteBody || "")}</p>
      </section>
    </main>
  </body>
</html>`;

  const outputHtml = path.resolve(manifestDir, manifest.outputHtml);
  const outputPdf = path.resolve(manifestDir, manifest.outputPdf);

  await fs.mkdir(path.dirname(outputHtml), { recursive: true });
  await fs.writeFile(outputHtml, html, "utf8");

  if (htmlOnly) {
    console.log(`HTML written to ${outputHtml}`);
    return;
  }

  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle" });
    await page.pdf({
      path: outputPdf,
      format: "A4",
      printBackground: true,
      displayHeaderFooter: true,
      margin: {
        top: "8mm",
        right: "10mm",
        bottom: "12mm",
        left: "10mm",
      },
      headerTemplate: `<div></div>`,
      footerTemplate: `
        <div style="width:100%; font-size:8px; color:#8b837c; padding:0 10mm; font-family:-apple-system, BlinkMacSystemFont, sans-serif; text-align:right;">
          <span class="pageNumber"></span>
        </div>
      `,
    });
  } finally {
    await browser.close();
  }

  console.log(`HTML written to ${outputHtml}`);
  console.log(`PDF written to ${outputPdf}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
