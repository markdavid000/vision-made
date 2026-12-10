type SiteEnv = Partial<Record<"SITE_URL" | "SITE_ENV", string>>;

export function isProductionSite(env: SiteEnv): boolean {
  return env.SITE_ENV === "production";
}

export function siteUrl(env: SiteEnv): string {
  return env.SITE_URL ? env.SITE_URL.replace(/\/+$/, "") : "http://localhost:3000";
}

const deployment: SiteEnv = {
  SITE_URL: process.env.SITE_URL,
  SITE_ENV: process.env.SITE_ENV,
};

export const siteConfig = {
  name: "Vision Made",
  description: "Tracksuits, suits, sportswear and headwear by Vision Made. Order from anywhere.",
  url: siteUrl(deployment),
  isProduction: isProductionSite(deployment),
} as const;
