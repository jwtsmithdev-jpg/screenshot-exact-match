import { COMPANY, FAQS, FOUNDERS, LAUNCH_YEAR, PRODUCTS, SEO } from "./content";

/**
 * Schema.org @graph for search and AI answer engines. Built from the same
 * content the page shows, so names, roles and FAQ answers never drift.
 */
export function buildJsonLd(siteUrl: string) {
  const orgId = `${siteUrl}/#organization`;
  const siteId = `${siteUrl}/#website`;
  const people = FOUNDERS.map((f) => ({
    "@type": "Person",
    "@id": `${siteUrl}/#${f.id}`,
    name: f.name,
    alternateName: f.alias,
    jobTitle: f.role,
    knowsAbout: f.focus,
    worksFor: { "@id": orgId },
    ...(f.link ? { sameAs: [f.link.href] } : {}),
  }));
  const apps = PRODUCTS.map((p) => ({
    "@type": "SoftwareApplication",
    "@id": `${siteUrl}/#${p.id}`,
    name: p.name,
    description: p.body,
    applicationCategory: p.schemaCategory,
    releaseNotes: `Launching ${LAUNCH_YEAR}`,
    creator: { "@id": orgId },
  }));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: COMPANY,
        url: `${siteUrl}/`,
        description: SEO.description, sameAs: ["https://www.crunchbase.com/organization/jwt-smith-technologies"],
        founders: people.map((p) => ({ "@id": p["@id"] })),
      },
      ...people,
      ...apps,
      { "@type": "WebSite", "@id": siteId, url: `${siteUrl}/`, name: COMPANY, publisher: { "@id": orgId } },
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/#webpage`,
        url: `${siteUrl}/`,
        name: SEO.title,
        description: SEO.description, sameAs: ["https://www.crunchbase.com/organization/jwt-smith-technologies"],
        isPartOf: { "@id": siteId },
        about: { "@id": orgId },
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
