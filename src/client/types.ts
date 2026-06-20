export type CmsBlock = {
  id?: string | number;
  type?: string;
  name?: string;
  block_type?: string;
  component?: string;
  data?: Record<string, any>;
  attrs?: Record<string, any>;
  content?: string | null;
  children?: CmsBlock[];
  blocks?: CmsBlock[];
  [key: string]: any;
};

export type CmsSeo = {
  title?: string | null;
  description?: string | null;
  keywords?: string | null;
  image?: string | null;
  [key: string]: any;
};

export type CmsPage = {
  id?: string | number;
  title?: string | null;
  slug?: string | null;
  excerpt?: string | null;
  content?: string | null;
  featured_image?: string | null;
  seo?: CmsSeo | null;
  blocks?: CmsBlock[];
  [key: string]: any;
};

export type CmsPost = CmsPage & {
  published_at?: string | null;
  category?: any;
  author?: any;
};

export type ApiResponse<T> = {
  success?: boolean;
  message?: string;
  data?: T;
};
