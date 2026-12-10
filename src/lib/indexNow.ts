// IndexNow tells Bing and other participating engines that URLs changed.
// Google does not take part. The key is public by design: engines verify it
// against public/<key>.txt, so it is not a secret.
import { SITE_URL } from "./seo";

const KEY = "d358289c913f1082dafebb404e5c7f7f";

export async function submitToIndexNow(paths: string[]): Promise<number> {
  // Preview and local builds must not announce production URLs.
  if (process.env.VERCEL_ENV !== "production" || paths.length === 0) return 0;

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(SITE_URL).host,
      key: KEY,
      keyLocation: `${SITE_URL}/${KEY}.txt`,
      urlList: paths.map((path) => `${SITE_URL}${path}`),
    }),
    cache: "no-store",
  });
  if (!res.ok) console.error("IndexNow rejected the submission:", res.status);
  return res.status;
}
