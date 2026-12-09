<script setup lang="ts">
useSchemaOrg([
  defineLocalBusiness({
    "@id": "https://www.harmonyroosters.com/#organization",
    name: "Harmony Roosters, LLC",
    url: "https://www.harmonyroosters.com/",
    description:
      "Harmony Roosters provides personalized home care, respite, nursing support, and licensed foster home services for individuals with developmental disabilities on Florida's Suncoast.",
    email: "harmonyroosters@gmail.com",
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
    areaServed: [
      {
        "@type": "Place",
        name: "Florida Suncoast",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Care and support services",

      itemListElement: [
        "Personal Supports",
        "Respite Care",
        "Nursing Support",
        "Residential Habilitation",
        "Foster Home Services",
      ].map((name) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name,
        },
      })),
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
