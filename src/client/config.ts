export type AstroBlockCmsConfig = {
  apiBaseUrl: string;
  pagesEndpoint: string;
  postsEndpoint: string;
  debug: boolean;
};

export function getCmsConfig(): AstroBlockCmsConfig {
  const globalConfig = typeof __ASTRO_BLOCK_CMS_CONFIG__ !== 'undefined' ? __ASTRO_BLOCK_CMS_CONFIG__ : undefined;

  const env: Record<string, any> = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};

  const apiBaseUrl =
    globalConfig?.apiBaseUrl ||
    env.PUBLIC_ASTRO_BLOCK_CMS_API_URL ||
    env.PUBLIC_CMS_API_URL ||
    env.PUBLIC_API_URL ||
    "https://api.tokobunga-24jam.com";

  const pagesEndpoint = globalConfig?.pagesEndpoint || "/api/v1/pages";
  const postsEndpoint = globalConfig?.postsEndpoint || "/api/v1/posts";
  const debug = globalConfig?.debug || false;

  return {
    apiBaseUrl,
    pagesEndpoint,
    postsEndpoint,
    debug,
  };
}

export function getApiBaseUrl(): string {
  return getCmsConfig().apiBaseUrl;
}

export function getPagesEndpoint(): string {
  return getCmsConfig().pagesEndpoint;
}

export function getPostsEndpoint(): string {
  return getCmsConfig().postsEndpoint;
}

export function isDebugMode(): boolean {
  return getCmsConfig().debug;
}

export function joinUrl(baseUrl: string, path: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const cleanPath = path.replace(/^\/+/, '');
  return `${cleanBase}/${cleanPath}`;
}
