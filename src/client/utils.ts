import type { CmsBlock } from "./types";
import { getApiBaseUrl, joinUrl } from "./config";

export function isExternalUrl(url: string): boolean {
  if (!url) return false;
  return /^(https?:)?\/\//i.test(url);
}

export function toAbsoluteUrl(url?: string | null): string | null {
  if (!url) return null;
  if (isExternalUrl(url)) return url;
  
  const baseUrl = getApiBaseUrl();
  return joinUrl(baseUrl, url);
}

export function getBlockData(block: CmsBlock): Record<string, any> {
  const data = block.data || {};
  const attrs = block.attrs || {};
  const { data: _d, attrs: _a, children: _c, blocks: _b, ...rest } = block;
  
  return {
    ...rest,
    ...attrs,
    ...data,
  };
}

export function getStringValue(...values: unknown[]): string {
  for (const val of values) {
    if (typeof val === 'string' && val.trim() !== '') {
      return val;
    }
  }
  return '';
}

export { joinUrl };

export function hasHtml(value: string): boolean {
  if (!value) return false;
  return /<[a-z][\s\S]*>/i.test(value);
}
