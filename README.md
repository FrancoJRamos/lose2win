# Lose 2 Win — PS2 BIOS-inspired writing page

## Run locally
1. Open this folder in Visual Studio Code.
2. Install/enable the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

Do not open `index.html` directly as a `file://` URL: the browser blocks `fetch()` requests
for Markdown files in that mode.

## Add a new article
1. Create a Markdown file in `posts/`, for example `posts/essay-one.md`.
2. Add a new entry to the `posts` object in `script.js` with its file path, title,
   category, metadata, and image caption.
3. Add a navigation button in `index.html` with `data-post="essay-one"`.

The page uses `marked` to render Markdown and DOMPurify to sanitize the generated HTML.
Both libraries are loaded from a CDN, so an internet connection is required for them.
