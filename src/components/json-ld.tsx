import { site, groups, facebookUrl } from "@/content/site";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "DanceSchool",
    name: site.brand,
    description: "Weekend breaking (breakdance) classes for beginners on Brisbane's north side.",
    url: site.url + "/",
    ...(facebookUrl && { sameAs: [facebookUrl] }),
    areaServed: site.suburbsServed.map((s) => ({ "@type": "Place", name: `${s}, QLD` })),
    address: { "@type": "PostalAddress", addressLocality: "Brisbane", addressRegion: "QLD", addressCountry: "AU" },
    founder: { "@type": "Person", name: site.instructor },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Breaking classes",
      // Kids groups are listed for search engines only once the Blue Card is held.
      itemListElement: groups.filter((g) => !g.kids || site.blueCardHeld).map((g) => ({ "@type": "Offer", itemOffered: { "@type": "Course", name: `Breaking: ${g.name}`, description: g.focus } })),
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
