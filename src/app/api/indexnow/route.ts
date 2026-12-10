// Run once a day by Vercel Cron (see vercel.json): announces posts and tools
// that changed recently. It takes no input, so it can only ever submit this
// site's own recently changed pages. Set CRON_SECRET to restrict who can run it.
import { NextResponse, type NextRequest } from "next/server";
import { submitToIndexNow } from "@/lib/indexNow";
import { getToolSlugs } from "@/lib/toolService";
import { wpQuery } from "@/lib/wordpress";

export const dynamic = "force-dynamic";

// Longer than the cron interval, so a late run does not skip anything.
const WINDOW_MS = 48 * 60 * 60 * 1000;

const RECENT_POSTS_QUERY = `
  query RecentlyModified {
    posts(first: 100, where: { status: PUBLISH, orderby: { field: MODIFIED, order: DESC } }) {
      nodes { slug modifiedGmt }
    }
  }
`;

export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const since = Date.now() - WINDOW_MS;
  const [data, tools] = await Promise.all([
    wpQuery<{ posts: { nodes: { slug: string; modifiedGmt: string }[] } }>(
      RECENT_POSTS_QUERY,
    ),
    getToolSlugs(),
  ]);

  const posts = data.posts.nodes
    .filter((p) => Date.parse(`${p.modifiedGmt}Z`) >= since)
    .map((p) => `/blogs/${p.slug}`);
  const changedTools = tools
    .filter((t) => t.modified && Date.parse(t.modified) >= since)
    .map((t) => `/tools/${t.slug}`);

  const paths = [
    ...posts,
    ...(posts.length ? ["/blogs"] : []),
    ...changedTools,
    ...(changedTools.length ? ["/tools"] : []),
  ];
  const status = await submitToIndexNow(paths);
  return NextResponse.json({ ok: true, submitted: status ? paths : [], status });
}
