<script setup lang="ts">
import {
  BUSINESS_EMAIL,
  BUSINESS_SITE_URL,
  CONTACT_PHONE,
  SERVICE_AREAS,
} from "@constants/business";

useSchemaOrg([
  defineOrganization({
    "@id": `${BUSINESS_SITE_URL}/#organization`,
    name: "Harmony Roosters, LLC",
    url: `${BUSINESS_SITE_URL}/`,
    description:
      "Harmony Roosters, LLC provides non-emergency home care for people with disabilities and seniors in Hillsborough County, Florida.",
    telephone: CONTACT_PHONE.number,
    email: BUSINESS_EMAIL,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Care inquiries",
      telephone: CONTACT_PHONE.number,
      email: BUSINESS_EMAIL,
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "16:00",
      },
    },
    founder: [
      {
        "@type": "Person",
        name: "Derek Robinson",
      },
      {
        "@type": "Person",
        name: "Cynthia Robinson",
      },
    ],
    areaServed: SERVICE_AREAS.map((name) => ({ "@type": "Place", name: `${name}, FL` })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Care and support services",

      itemListElement: ["Companionship", "Residential Habilitation", "Private Duty Nursing"].map(
        (name) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name,
          },
        }),
      ),
    },
  }),
]);
useHead({
  link: [
    // Stable, unhashed paths in public/ so Google's favicon crawler keeps finding them across deploys.
    { rel: "icon", type: "image/png", sizes: "96x96", href: "/favicon-96x96.png" },
    { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
    { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
    { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
  ],
});
</script>

<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
