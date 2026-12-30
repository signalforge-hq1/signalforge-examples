# Signal Forge website

This branch (`render-site`) contains the static files for https://signalforge.dev/. Render publishes the repository root automatically on every push.

## Adding pages to the sitemap

When Marketing publishes a new page (for example, a comparison or tutorial page), add an entry to `sitemap.xml` before `</urlset>`:

```xml
  <url>
    <loc>https://signalforge.dev/compare/</loc>
    <lastmod>2026-12-30</lastmod>
  </url>
```

- Use the page's full canonical HTTPS URL. For `compare/index.html`, that is `https://signalforge.dev/compare/`. Verify the URL returns 200 after deploying.
- Set `<lastmod>` to the date the page was added or last changed, in `YYYY-MM-DD` format. Update it when the page content changes, and remove the entry if the page is removed.
- Do not list `404.html`, duplicate URLs such as `/index.html`, or section anchors such as `/#pricing` (search engines ignore the fragment).
- Add `https://signalforge.dev/llms.txt` if that file is published later.

Commit and push both the new page and `sitemap.xml` to `render-site`. Then check that `curl -i https://signalforge.dev/sitemap.xml` returns the updated list. `robots.txt` already points crawlers to this sitemap.
