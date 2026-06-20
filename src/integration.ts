import type { AstroIntegration } from "astro";

export type AstroBlockCmsIntegrationOptions = {
  apiBaseUrl?: string;
  pagesEndpoint?: string;
  postsEndpoint?: string;
  debug?: boolean;
};

const defaultOptions: Required<AstroBlockCmsIntegrationOptions> = {
  apiBaseUrl: "https://api.tokobunga-24jam.com",
  pagesEndpoint: "/api/v1/pages",
  postsEndpoint: "/api/v1/posts",
  debug: false,
};

export default function blockCms(
  options: AstroBlockCmsIntegrationOptions = {}
): AstroIntegration {
  const resolvedOptions = {
    ...defaultOptions,
    ...options,
  };

  return {
    name: "astro-block-cms",
    hooks: {
      "astro:config:setup": ({ updateConfig }) => {
        updateConfig({
          vite: {
            define: {
              __ASTRO_BLOCK_CMS_CONFIG__: JSON.stringify(resolvedOptions),
            },
          },
        });
      },
    },
  };
}
