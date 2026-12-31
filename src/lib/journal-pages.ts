// Posts with their own design. A file here with the same name as a journal
// Markdown file replaces the usual article page; the Markdown file still
// supplies the title, summary, date, cover and Draft switch.
const files = import.meta.glob<string>("../content/journal-pages/*.html", {
  query: "?raw",
  import: "default",
  eager: true,
});

export const journalPages = new Map(
  Object.entries(files).map(([path, html]) => [
    path
      .split("/")
      .at(-1)!
      .replace(/\.html$/, ""),
    html,
  ]),
);
