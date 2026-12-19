import {
  definition,
  documents,
  faq,
  featured,
  football,
  lastUpdated,
  pair,
  site,
  voice,
} from "@/data/content";

/**
 * One JSON-LD @graph describing the site, the profile page, the person,
 * the FAQ and the featured projects. Every value comes from content.ts,
 * so structured data always matches what is visible on the page.
 */
export function buildStructuredData() {
  const url = site.url;
  const personId = `${url}/#person`;

  const projects = [
    { name: featured.title, description: featured.summary },
    { name: voice.title, description: voice.summary },
    ...pair.map((p) => ({ name: p.title, description: p.summary })),
    { name: documents.title, description: documents.summary },
    { name: football.title, description: football.summary },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url: `${url}/`,
        name: site.name,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${url}/#profile`,
        url: `${url}/`,
        name: site.title,
        isPartOf: { "@id": `${url}/#website` },
        mainEntity: { "@id": personId },
        dateModified: lastUpdated.iso,
        primaryImageOfPage: `${url}/og.png`,
      },
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        givenName: "Rutul",
        familyName: "Patel",
        jobTitle: "AI Engineer & Data Scientist",
        description: definition,
        url: `${url}/`,
        image: `${url}/og.png`,
        email: `mailto:${site.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: site.city,
          addressRegion: "Gujarat",
          addressCountry: "IN",
        },
        sameAs: [site.linkedin, site.github].filter(Boolean),
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: "Dhirubhai Ambani Institute of Information and Communication Technology (DA-IICT)",
          },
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
          "Optical character recognition",
          "Computer vision",
          "Python",
          "FastAPI",
          "Fintech",
        ],
        hasOccupation: {
          "@type": "Occupation",
          name: "AI Engineer",
          occupationLocation: { "@type": "Country", name: "India" },
          skills: "Python, Machine Learning, LLMs, RAG, AI Agents, FastAPI, Docker, AWS, Google Cloud",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}/#faq`,
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "ItemList",
        "@id": `${url}/#projects`,
        name: "Selected projects by Rutul Patel",
        itemListElement: projects.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "CreativeWork",
            name: p.name,
            description: p.description,
            creator: { "@id": personId },
          },
        })),
      },
    ],
  };
}
