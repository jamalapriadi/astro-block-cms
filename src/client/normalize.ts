import type { CmsBlock, CmsPage, CmsPost } from "./types";
import { toAbsoluteUrl } from "./utils";

export function getBlockType(block: CmsBlock): string {
  if (block.type) return block.type;
  if (block.name) return block.name;
  if (block.block_type) return block.block_type;
  if (block.component) return block.component;
  return "unknown";
}

export function normalizeBlock(rawBlock: any): CmsBlock {
  if (!rawBlock || typeof rawBlock !== "object") {
    return { type: "unknown", data: {} };
  }

  const block: CmsBlock = { ...rawBlock };
  block.type = getBlockType(rawBlock);

  if (block.children) {
    block.children = normalizeBlocks(block.children);
  }
  if (block.blocks) {
    block.blocks = normalizeBlocks(block.blocks);
  }

  return block;
}

export function normalizeBlocks(rawBlocks: any): CmsBlock[] {
  if (!rawBlocks) return [];
  
  let blocksArray: any[] = [];
  
  if (Array.isArray(rawBlocks)) {
    blocksArray = rawBlocks;
  } else if (typeof rawBlocks === "object") {
    // If it's an object containing blocks array
    if (Array.isArray(rawBlocks.blocks)) blocksArray = rawBlocks.blocks;
    else if (Array.isArray(rawBlocks.content_blocks)) blocksArray = rawBlocks.content_blocks;
    else if (Array.isArray(rawBlocks.editor_blocks)) blocksArray = rawBlocks.editor_blocks;
    else if (Array.isArray(rawBlocks.builder)) blocksArray = rawBlocks.builder;
    else if (Array.isArray(rawBlocks.sections)) blocksArray = rawBlocks.sections;
  }

  return blocksArray.map(normalizeBlock);
}

export function normalizeCmsPage(raw: any): CmsPage {
  if (!raw) return {};

  const page: CmsPage = { ...raw };

  let blocks = normalizeBlocks(raw.blocks || raw.content_blocks || raw.editor_blocks || raw.builder || raw.sections);

  // Fallback to HTML content if no blocks but content exists
  if (blocks.length === 0 && raw.content) {
    blocks = [
      {
        type: "html",
        data: {
          content: raw.content
        }
      }
    ];
  }

  page.blocks = blocks;

  if (page.featured_image && typeof page.featured_image === "string") {
    page.featured_image = toAbsoluteUrl(page.featured_image) || page.featured_image;
  }

  if (page.seo && page.seo.image && typeof page.seo.image === "string") {
    page.seo.image = toAbsoluteUrl(page.seo.image) || page.seo.image;
  }

  return page;
}

export function normalizeCmsPost(raw: any): CmsPost {
  return normalizeCmsPage(raw) as CmsPost;
}
