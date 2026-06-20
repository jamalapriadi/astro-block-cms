import { getApiBaseUrl, getPagesEndpoint, getPostsEndpoint, joinUrl } from "./config";
import { normalizeCmsPage, normalizeCmsPost } from "./normalize";
import type { CmsPage, CmsPost } from "./types";

export * from "./types";
export * from "./config";
export * from "./utils";
export * from "./blocks";
export * from "./normalize";

export async function fetchCms<T>(
  endpoint: string,
  init?: RequestInit
): Promise<T | null> {
  try {
    const url = joinUrl(getApiBaseUrl(), endpoint);
    const response = await fetch(url, init);

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`[astro-block-cms] Failed to fetch CMS data from ${endpoint}:`, error);
    return null;
  }
}

function extractData<T>(res: any): T | null {
  if (!res) return null;
  if (res.success === true && res.data) {
    return res.data;
  }
  if (res.data && !res.success) {
    return res.data; // might be just { data: {...} }
  }
  // Otherwise assume it's the direct object
  return res;
}

export async function getPageBySlug(slug: string): Promise<CmsPage | null> {
  const endpoint = joinUrl(getPagesEndpoint(), slug);
  const res = await fetchCms<any>(endpoint);
  
  if (!res) return null;
  
  const rawData = extractData<any>(res);
  if (!rawData) return null;

  return normalizeCmsPage(rawData);
}

export async function getPostBySlug(slug: string): Promise<CmsPost | null> {
  const endpoint = joinUrl(getPostsEndpoint(), slug);
  const res = await fetchCms<any>(endpoint);
  
  if (!res) return null;
  
  const rawData = extractData<any>(res);
  if (!rawData) return null;

  return normalizeCmsPost(rawData);
}
