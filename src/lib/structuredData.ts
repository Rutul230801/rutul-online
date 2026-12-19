import { definition, faq, lastUpdated, projects, site, type Project } from "@/data/content";

/**
 * JSON-LD built only from content.ts, so structured data always matches
 * what is visible on the page.
 */
const url = site.url;
const personId = `${url}/#person`;

function person() {
  return {
    "@type": "Person",
    "@id": personId,
    name: site.name,
    givenName: "Rutul",
    familyName: "Patel",
    jobTitle: site.role,
    description: definition,
    url: `${url}/`,
    image: site.portrait ? `${url}${site.portrait}` : `${url}/og.png`,
    email: `mailto:${site.email}`,
    address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: "Gujarat", addressCountry: "IN" },
    sameAs: [site.linkedin, site.github].filter(Boolean),
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Dhirubhai Ambani Institute of Information and Communication Technology (DA-IICT)" },
      { "@type": "CollegeOrUniversity", name: "St. Xavier's College, Ahmedabad" },
    ],
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "M.Sc. in Data Science" },
      { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "B.Sc. in Mathematics" },
    ],
    award: "Data Insight Award, Chinmay Finlease (2025)",
    knowsAbout: [
      "Artificial intelligence",
      "Machine learning",
      "Large language models",
      "Retrieval-augmented generation",
      "AI agents",
      "Voice AI",
      "Credit risk modeling",
      "Document AI",
      "Computer vision",
      "Python",
      "FastAPI",
    ],
  };
}

export function buildStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${url}/#website`, url: `${url}/`, name: site.name, description: site.description, inLanguage: "en", publisher: { "@id": personId } },
      {
        "@type": "ProfilePage",
        "@id": `${url}/#profile`,
        url: `${url}/`,
        name: site.title,
        isPartOf: { "@id": `${url}/#website` },
        mainEntity: { "@id": personId },
        dateModified: lastUpdated.iso,
      },
      person(),
      {
        "@type": "FAQPage",
        "@id": `${url}/#faq`,
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "ItemList",
        "@id": `${url}/#projects`,
        name: `Case studies by ${site.name}`,
        itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${url}/projects/${p.slug}/`, name: p.title })),
      },
    ],
  };
}

export function buildCaseStudyData(p: Project) {
  const pageUrl = `${url}/projects/${p.slug}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${url}/` },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${url}/#projects` },
          { "@type": "ListItem", position: 3, name: p.title, item: pageUrl },
        ],
      },
      {
        "@type": "CreativeWork",
        "@id": `${pageUrl}#work`,
        url: pageUrl,
        name: p.title,
        description: p.summary,
        genre: p.category,
        about: p.domain,
        keywords: p.stack.join(", "),
        dateModified: lastUpdated.iso,
        creator: { "@type": "Person", "@id": personId, name: site.name, url: `${url}/` },
        isPartOf: { "@id": `${url}/#website` },
      },
    ],
  };
}
