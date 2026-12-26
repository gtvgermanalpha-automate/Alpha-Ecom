import { categories, categoryOf, insights, marketplaces, projects, serviceOf } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { plainInline } from "@/lib/inline-text";

export const dynamic = "force-static";

/**
 * llms.txt — a plain-markdown map of the site for AI assistants and answer
 * engines (the convention from llmstxt.org). Built from the CMS, so it stays
 * current as services and articles change.
 */
export function GET() {
  const url = (path: string) => new URL(path, siteConfig.url).href;

  const lines: string[] = [
    `# ${siteConfig.name}`,
    "",
    `> ${plainInline(siteConfig.description)}`,
    "",
    `${siteConfig.name} has been helping businesses grow online since ${siteConfig.foundedYear}. Contact: ${siteConfig.email}.`,
    "",
    "## Services",
    "",
  ];

  for (const area of categories) {
    lines.push(`### ${area.name}`, "");
    // Pages left out of the menus (the SEO pages per industry) belong on this map too.
    for (const m of marketplaces.filter((m) => categoryOf(m) === area.key)) {
      lines.push(`- [${m.name}](${url(`/services/${m.slug}`)}): ${plainInline(m.blurb)}`);
    }
    lines.push("");
  }

  lines.push("## Case studies", "");
  lines.push(`- [All case studies](${url("/portfolio")})`);
  for (const p of projects) {
    const filed = [serviceOf(p), p.category].filter(Boolean).join(", ");
    lines.push(`- [${p.title}](${url(`/portfolio/${p.slug}`)}) (${filed}): ${plainInline(p.excerpt)}`);
  }

  lines.push("", "## Guides", "");
  for (const p of insights) {
    if (p.slug) lines.push(`- [${p.title}](${url(`/blog/${p.slug}`)}): ${plainInline(p.excerpt)}`);
  }

  lines.push(
    "",
    "## Company",
    "",
    `- [About](${url("/about")})`,
    `- [Contact](${url("/contact")}): ${[siteConfig.email, siteConfig.phone.trim()].filter(Boolean).join(", ")}`,
    ""
  );

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
