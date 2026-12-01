/** Адрес сайта без слэша на конце. В проде задаётся NEXT_PUBLIC_SITE_URL. */
export function getBaseUrl() {
  const env = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL;

  if (!env) return "http://localhost:3000";

  const withProtocol = env.startsWith("http://") || env.startsWith("https://")
    ? env
    : `https://${env}`;

  return withProtocol.replace(/\/+$/, "");
}
