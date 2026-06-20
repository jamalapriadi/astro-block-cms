export const CMS_BLOCK_TYPES = {
  heading: ["heading", "core/heading", "HeadingBlock"],

  paragraph: [
    "paragraph",
    "text",
    "core/paragraph",
    "ParagraphBlock"
  ],

  image: ["image", "core/image", "ImageBlock"],

  button: [
    "button",
    "buttons",
    "core/button",
    "ButtonBlock"
  ],

  html: [
    "html",
    "raw_html",
    "custom_html",
    "core/html",
    "HtmlBlock"
  ],

  richEditor: [
    "rich_editor",
    "rich-editor",
    "richEditor",
    "RichEditor",
    "RichEditorBlock",
    "wysiwyg",
    "tinymce",
    "tiptap",
    "editor",
    "editorjs",
    "core/freeform"
  ],

  quote: [
    "quote",
    "blockquote",
    "core/quote",
    "QuoteBlock"
  ],

  gallery: [
    "gallery",
    "images",
    "core/gallery",
    "GalleryBlock"
  ],

  faq: [
    "faq",
    "faqs",
    "accordion",
    "FaqBlock"
  ],

  spacer: [
    "spacer",
    "divider",
    "core/spacer",
    "SpacerBlock"
  ]
} as const;

export function resolveBlockType(type?: string | null): string {
  if (!type) return "unknown";
  
  const normalizedType = type.toLowerCase();
  
  for (const [standardType, aliases] of Object.entries(CMS_BLOCK_TYPES)) {
    if (aliases.map(a => a.toLowerCase()).includes(normalizedType)) {
      return standardType;
    }
  }
  
  return "unknown";
}
