const PRODUCTION_URL = "https://armplus.pro";

/** Адрес сайта без слэша на конце. От него строятся sitemap, robots и канонические ссылки. */
export function getBaseUrl() {
  if (process.env.NODE_ENV === "production") return PRODUCTION_URL;
  return "http://localhost:3000";
}
