# astro-block-cms

[![CI](https://github.com/jamalapriadi/astro-block-cms/actions/workflows/ci.yml/badge.svg)](https://github.com/jamalapriadi/astro-block-cms/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/jamalapriadi/astro-block-cms?style=flat-square)](https://github.com/jamalapriadi/astro-block-cms/releases)
![Astro](https://img.shields.io/badge/Astro-4%20%7C%205-BC52EE?style=flat-square&logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Zero Client JS](https://img.shields.io/badge/Client_JS-Zero-0EA5E9?style=flat-square)
![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)

Reusable Astro integration and block renderer for headless CMS APIs with JSON blocks.

This library allows you to easily integrate any CMS that provides JSON-based block content (e.g., from a WYSIWYG editor or Block Editor) into your Astro project. It handles data fetching, data normalization, and rendering blocks as clean Astro components without requiring client-side JavaScript.

## Features

- **Astro Integration**: Easily configure your global API settings in `astro.config.mjs`.
- **Block Renderer**: Automatically map JSON block data to Astro components.
- **Rich Editor Support**: Seamlessly render HTML from WYSIWYG editors (TinyMCE, TipTap, Editor.js).
- **Fallback Content**: Automatically fall back to raw HTML if blocks are not provided by the API.
- **Zero Client-Side JS**: Fully rendered on the server.
- **Customizable**: Add custom blocks by resolving their types.
- **SEO & Links**: Automatically resolves relative images to absolute URLs.

## Installation

### Via npm

```bash
npm install astro-block-cms
```

### Via GitHub

```bash
npm install github:jamalapriadi/astro-block-cms
```

## Configuration

Add the integration to your `astro.config.mjs` and configure the default endpoints.

```ts
import { defineConfig } from "astro/config";
import blockCms from "astro-block-cms";

export default defineConfig({
  integrations: [
    blockCms({
      apiBaseUrl: "https://api.web.com",
      pagesEndpoint: "/api/v1/pages",
      postsEndpoint: "/api/v1/posts",
      debug: false,
    }),
  ],
});
```

### Environment Variables

You can override the `apiBaseUrl` via environment variables. The library checks the following in order of priority:

1. `__ASTRO_BLOCK_CMS_CONFIG__` (from integration options)
2. `PUBLIC_ASTRO_BLOCK_CMS_API_URL`
3. `PUBLIC_CMS_API_URL`
4. `PUBLIC_API_URL`

Example `.env`:
```env
PUBLIC_ASTRO_BLOCK_CMS_API_URL=https://api.web.com
```

## Usage

### Rendering a Single Page

Fetch data from the CMS and render it using the `CmsPageRenderer` component.

```astro
---
import { getPageBySlug } from "astro-block-cms/client";
import CmsPageRenderer from "astro-block-cms/components/CmsPageRenderer.astro";

const page = await getPageBySlug("faq");

if (!page) {
  return Astro.redirect("/404");
}
---

<CmsPageRenderer page={page} showTitle={true} showFeaturedImage={true} />
```

### Dynamic Routing for Pages

For a catch-all route like `[slug].astro`:

```astro
---
import { getPageBySlug } from "astro-block-cms/client";
import CmsPageRenderer from "astro-block-cms/components/CmsPageRenderer.astro";

const { slug } = Astro.params;
const page = await getPageBySlug(slug);

if (!page) {
  return Astro.redirect("/404");
}
---

<CmsPageRenderer page={page} showTitle={true} />
```

### Dynamic Routing for Posts

Similar to pages, you can fetch blog posts:

```astro
---
import { getPostBySlug } from "astro-block-cms/client";
import CmsPageRenderer from "astro-block-cms/components/CmsPageRenderer.astro";

const { slug } = Astro.params;
const post = await getPostBySlug(slug);

if (!post) {
  return Astro.redirect("/404");
}
---

<CmsPageRenderer page={post} showTitle={true} />
```

## Expected API Response Format

The library supports standard JSON responses from REST APIs. Example:

```json
{
  "success": true,
  "data": {
    "title": "FAQ",
    "slug": "faq",
    "content": "<p>Fallback HTML content</p>",
    "blocks": [
      {
        "type": "heading",
        "data": {
          "level": 2,
          "text": "Frequently Asked Questions"
        }
      },
      {
        "type": "RichEditor",
        "data": {
          "content": "<h2>Judul Konten</h2><p>Ini adalah isi konten dari rich editor.</p>"
        }
      },
      {
        "type": "faq",
        "data": {
          "items": [
            {
              "question": "How to order?",
              "answer": "You can order from our website."
            }
          ]
        }
      }
    ],
    "seo": {
      "title": "FAQ",
      "description": "Frequently asked questions"
    }
  }
}
```

If the API does not provide `blocks` but does provide `content`, the library will automatically generate a fallback HTML block.

## Supported Default Blocks

The library comes with built-in Astro components for common block types:

- `heading`
- `paragraph`
- `image`
- `button`
- `html`
- `richEditor`
- `quote`
- `gallery`
- `faq`
- `spacer`

### RichEditor Block

The `richEditor` block is a special block designed to handle content from WYSIWYG editors like TinyMCE, TipTap, Editor.js (HTML output), or WordPress-like classic editors.

It will parse the content and intelligently render it using Tailwind Typography prose styles if HTML is detected, or as standard text if plain text is detected.

The renderer recognizes numerous aliases for this block type:
`RichEditor`, `rich_editor`, `rich-editor`, `wysiwyg`, `tinymce`, `tiptap`, `editor`, `editorjs`, and `core/freeform`.

Example data structure:
```json
{
  "type": "RichEditor",
  "data": {
    "content": "<h2>Title</h2><p>Rich text content here.</p>"
  }
}
```

## Adding Custom Blocks

To add custom blocks:
1. Create a new Astro component for your block.
2. You can create a custom `BlockRenderer.astro` in your project by copying the default one from `astro-block-cms/components/BlockRenderer.astro`.
3. Add your new component mapping into your copied `BlockRenderer.astro`.
4. Ensure your block type is correctly resolved.

*Note: Runtime component injection may be added in future versions. For now, replacing or wrapping `BlockRenderer.astro` is the recommended approach for advanced use cases.*

## Security Note

- The `html` and `richEditor` blocks use Astro's `set:html` directive.
- Ensure that the HTML output from your CMS is properly **sanitized on the backend** before being sent to the client.
- This library acts only as a renderer and does not implement a client-side HTML sanitizer.

## Development

### Local Setup
Clone the repository, install dependencies, and run the playground environment to test block rendering locally.

```bash
npm install
npm run dev
```

Visit the following local URLs:
- `http://localhost:4321/faq` (Test API fetching)
- `http://localhost:4321/block-preview` (Test static block rendering)

### Build
Compile the TypeScript and client source files:
```bash
npm run build
```

## Related Ecosystem

- [laravel-cms-starter-pack](https://github.com/jamalapriadi/laravel-cms-starter-pack) — Laravel 13 CMS Starter Pack with block-based page builder
- [laravel-inertia-block-editor](https://github.com/jamalapriadi/laravel-inertia-block-editor) — Reusable Laravel + Inertia + React block editor package
- [laravel-dynamic-content-builder](https://github.com/jamalapriadi/laravel-dynamic-content-builder) — Dynamic content types & custom fields builder for Laravel

## License

This project is open-sourced under the [MIT License](LICENSE).
