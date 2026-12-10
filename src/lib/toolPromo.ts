// Extra calls to action for tool pages that offer a download. Tools without an
// entry here keep the plain layout. The zip link itself is read from the page
// content in WordPress, so uploading a new version needs no code change.

const MEDIA = "https://portfolio-cms.wasmer.app/wp-content/uploads/2026/12";

export type ToolPromo = {
  cta: string;
  demoLabel: string;
  tagline: string;
  facts: string[];
  // Section links: [label, text found in that <h2> of the WordPress content].
  jumps: [string, string][];
  // Left, middle, right of the picture stack beside the title.
  shots: { src: string; alt: string }[];
  shotRatio: string;
  hireTitle: string;
  // Set when the WordPress content has no download banner of its own.
  closing?: { title: string; text: string };
};

const PROMOS: Record<string, ToolPromo> = {
  "cine-studio-free-ai-video-editor": {
    cta: "Download free",
    demoLabel: "Try the demo",
    tagline: "Free to use. No watermark.",
    facts: [
      "Your video is edited on your own PC",
      "Reel captions, zooms and colour looks",
      "Windows 10 or 11 with Node.js 20.9+",
    ],
    jumps: [
      ["Looks", "Type a vibe"],
      ["Captions", "top caption"],
      ["Reel moves", "Make it move"],
      ["Install", "How to install"],
      ["Limits", "Limits to know"],
    ],
    shots: [
      { src: `${MEDIA}/cine-studio-reel-fill.webp`, alt: "Full screen vertical reel exported by Cine Studio" },
      { src: `${MEDIA}/cine-studio-caption-reel-v2.webp`, alt: "Reel with a bold top caption made in Cine Studio" },
      { src: `${MEDIA}/cine-studio-reel-blur.webp`, alt: "Blur background reel exported by Cine Studio" },
    ],
    shotRatio: "aspect-[9/16]",
    hireTitle: "Want an editing or AI tool of your own?",
  },
  "claude-code-image-generation-skill": {
    cta: "Download the skill",
    demoLabel: "See it work",
    tagline: "Free skill. No API key.",
    facts: [
      "Images and icons saved into your project",
      "Compressed automatically for the web",
      "Needs Claude Code, Codex CLI and Python",
    ],
    jumps: [
      ["Examples", "one paragraph"],
      ["Features", "What this skill does"],
      ["Install", "How to install"],
      ["Use it", "How to use"],
      ["Limits", "Limits to know"],
    ],
    shots: [
      { src: `${MEDIA}/claude-skill-astro.webp`, alt: "Astronaut swinging from a crescent moon, generated with the skill" },
      { src: `${MEDIA}/claude-skill-tiger.webp`, alt: "Tiger dissolving into liquid gold, generated with the skill" },
      { src: `${MEDIA}/claude-skill-city.webp`, alt: "Miniature night city in a coffee cup, generated with the skill" },
    ],
    shotRatio: "aspect-[3/4]",
    hireTitle: "Want AI built into your own workflow?",
    closing: {
      title: "Your next image is one sentence away.",
      text: "Free download. Unzip it into your Claude skills folder.",
    },
  },
};

export function getToolPromo(slug: string, contentHtml: string) {
  const promo = PROMOS[slug];
  const download = contentHtml.match(/href="([^"]+\.zip)"/)?.[1];
  return promo && download ? { ...promo, download } : null;
}

// Gives the headings named in `jumps` an id, and returns only the links that
// found their heading.
export function addJumpIds(html: string, jumps: [string, string][]) {
  const links: { label: string; id: string }[] = [];
  const out = html.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/g, (all, attrs: string, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, "").toLowerCase();
    const hit = jumps.find(([, match]) => text.includes(match.toLowerCase()));
    if (!hit || attrs.includes("id=")) return all;
    const id = hit[0].toLowerCase().replace(/\s+/g, "-");
    if (links.some((l) => l.id === id)) return all;
    links.push({ label: hit[0], id });
    return `<h2 id="${id}"${attrs}>${inner}</h2>`;
  });
  return { html: out, links };
}
