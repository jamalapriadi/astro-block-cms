import type { AstroBlockCmsIntegrationOptions } from "./integration";

declare global {
  const __ASTRO_BLOCK_CMS_CONFIG__:
    | Required<AstroBlockCmsIntegrationOptions>
    | undefined;
}

export {};
