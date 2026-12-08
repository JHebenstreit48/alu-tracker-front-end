export type HomeQuickLink = {
  title: string;
  description: string;
  path: string;
  highlight?: boolean;
  badge?: string;
};

export type HomeNewsItem = {
  date: string;
  headline: string;
  summary: string;
  path?: string;
  linkText?: string;
};