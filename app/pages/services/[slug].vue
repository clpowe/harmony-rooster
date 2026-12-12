<script setup lang="ts">
import { CONTACT_PHONE } from "@constants/business";
import { APD_WAIVER_APPLICATION, getService, servicePath } from "@constants/services";
import type { ServicePageContent } from "@types/services";

definePageMeta({
  validate: (route) => Boolean(getService(route.params.slug)),
});

const route = useRoute();
const service = computed(() => getService(route.params.slug) as ServicePageContent);

const relatedServices = computed(() =>
  service.value.related
    .map((slug) => getService(slug))
    .filter((item): item is ServicePageContent => Boolean(item)),
);

useSeoMeta({
  title: () => service.value.seoTitle,
  description: () => service.value.metaDescription,
  ogTitle: () => service.value.seoTitle,
  ogDescription: () => service.value.metaDescription,
});

useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [
      { name: "Home", item: "/" },
      { name: "Services", item: "/#our-services" },
      { name: service.value.name },
    ],
  }),
  defineWebPage({ "@type": "FAQPage" }),
  ...service.value.faqs.map((faq) =>
    defineQuestion({ name: faq.question, acceptedAnswer: faq.answer }),
  ),
]);
</script>

<template>
  <main class="service-page flow">
    <nav class="service-breadcrumb-nav wrapper" aria-label="Breadcrumb">
      <ol class="service-breadcrumb cluster u-list-reset" role="list">
        <li><NuxtLink to="/">Home</NuxtLink></li>
        <li><NuxtLink to="/#our-services">Services</NuxtLink></li>
        <li>
          <span aria-current="page">{{ service.name }}</span>
        </li>
      </ol>
    </nav>

    <AppPanel as="header" class="service-hero wrapper split" aria-labelledby="service-heading">
      <div class="service-hero__content flow">
        <p v-if="service.eyebrow" class="service-hero__eyebrow">{{ service.eyebrow }}</p>
        <Typography id="service-heading" tag="h1" variant="heading-medium" class="color-primary">
          {{ service.heading }}
        </Typography>
        <Typography v-for="text in service.lede" :key="text" tag="p" variant="body-large">
          {{ text }}
        </Typography>

        <div v-if="service.eligibility" :id="service.eligibility.id" class="service-note">
          <span class="service-note__icon" aria-hidden="true"><AppIcon name="lucide:info" /></span>
          <div class="service-note__text flow">
            <p v-for="text in service.eligibility.body" :key="text">{{ text }}</p>
            <AppTextLink :href="service.eligibility.link.href">
              {{ service.eligibility.link.label }}
            </AppTextLink>
          </div>
        </div>

        <div class="cluster">
          <AppButton href="#contact">
            {{ service.primaryCta }}
            <template #icon-end><AppIcon name="lucide:arrow-right" /></template>
          </AppButton>
          <AppButton :href="CONTACT_PHONE.href" variant="accent">
            <template #icon-start><AppIcon name="lucide:phone" /></template>
            {{ CONTACT_PHONE.label }}
          </AppButton>
        </div>
      </div>

      <!-- Nuxt Image v1's inline SSR error handler conflicts with the site's CSP. -->
      <NuxtImg
        :onerror="undefined"
        :src="service.image.src"
        :alt="service.image.alt"
        :width="service.image.width"
        :height="service.image.height"
        class="service-hero__image"
        loading="eager"
        fetchpriority="high"
      />
    </AppPanel>

    <AppPanel
      v-for="section in service.sections"
      :id="section.id"
      :key="section.id"
      class="service-section wrapper"
      :class="section.items || section.steps ? 'flow' : 'split'"
      :aria-labelledby="`${section.id}-heading`"
    >
      <SectionHeader :id="`${section.id}-heading`" :title="section.title">
        <template v-if="section.intro" #description>{{ section.intro }}</template>
      </SectionHeader>

      <div class="service-section__content flow">
        <ul v-if="section.items" class="service-cards auto-grid u-list-reset" role="list">
          <li v-for="item in section.items" :key="item.title" class="service-card flow">
            <h3 class="service-card__title">{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </li>
        </ul>

        <ol v-if="section.steps" class="service-steps auto-grid u-list-reset" role="list">
          <AppStepCard
            v-for="(step, index) in section.steps"
            :key="step.title"
            :step="index + 1"
            :title="step.title"
          >
            {{ step.text }}
          </AppStepCard>
        </ol>

        <Typography v-for="text in section.body" :key="text" tag="p" variant="body-medium">
          {{ text }}
        </Typography>

        <div v-if="section.link || section.cta" class="cluster">
          <AppButton v-if="section.cta" :href="section.cta.href">
            {{ section.cta.label }}
            <template #icon-end><AppIcon name="lucide:arrow-right" /></template>
          </AppButton>
          <AppTextLink v-if="section.link" :href="section.link.href">
            {{ section.link.label }}
          </AppTextLink>
        </div>
      </div>
    </AppPanel>

    <FAQSection
      :title="service.faqTitle"
      :description="`Answers to common questions about ${service.name.toLowerCase()}.`"
      :items="service.faqs"
    />

    <ApplyBand>
      <template #title>{{ service.closing.title }}</template>
      <template #description>
        {{ service.closing.text }}
        New to waiver funding?
        <a :href="APD_WAIVER_APPLICATION.href">{{ APD_WAIVER_APPLICATION.label }}</a
        >.
      </template>
    </ApplyBand>

    <AppPanel
      as="nav"
      class="service-related wrapper split"
      aria-labelledby="related-services-heading"
    >
      <SectionHeader id="related-services-heading" title="Related Services">
        <template #description>Other ways we support individuals and families.</template>
        <AppTextLink href="/#our-services">All services</AppTextLink>
      </SectionHeader>

      <ul class="service-cards auto-grid u-list-reset" role="list">
        <li v-for="item in relatedServices" :key="item.slug" class="service-card flow">
          <h3 class="service-card__title">{{ item.name }}</h3>
          <p>{{ item.summary }}</p>
          <AppTextLink :href="servicePath(item.slug)">
            Learn more<span class="visually-hidden"> about {{ item.name }}</span>
          </AppTextLink>
        </li>
      </ul>
    </AppPanel>
  </main>
</template>

<style scoped>
@layer blocks {
  .service-page {
    --flow-space: var(--space-section);
  }

  .service-page :deep(.section-header > h2) {
    font-size: var(--text-heading-3);
  }

  .service-page :deep(.apply-band__content h2) {
    font-size: var(--text-heading-2);
  }

  .service-breadcrumb-nav {
    padding-block-start: var(--space-400);
  }

  .service-breadcrumb-nav + .service-hero {
    margin-block-start: var(--space-400);
  }

  .service-hero {
    --split-columns: minmax(0, 1.4fr) minmax(0, 1fr);
    --split-align: center;
  }

  .service-hero__content {
    --flow-space: var(--space-450);
  }

  .service-breadcrumb {
    --cluster-gap: var(--space-200);
    font-size: var(--text-small);

    & li + li::before {
      content: "/";
      margin-inline-end: var(--space-200);
      color: var(--clr-text-subtle);
    }

    & a {
      color: var(--clr-text-muted);
      text-underline-offset: 0.2em;
    }

    & a:hover {
      color: var(--clr-primary-500);
    }

    & [aria-current="page"] {
      color: var(--clr-text);
    }
  }

  .service-hero__eyebrow {
    font-size: var(--text-caption);
    letter-spacing: var(--tracking-eyebrow);
    text-transform: uppercase;
    color: var(--clr-text-muted);
  }

  .service-hero__image {
    inline-size: 100%;
    block-size: auto;
    object-fit: cover;
    border-radius: var(--radius-nested);
  }

  .service-section {
    --flow-space: var(--space-600);
  }

  .service-section__content {
    --flow-space: var(--space-500);
    min-inline-size: 0;
  }

  .service-cards,
  .service-steps {
    --auto-grid-min: 14rem;
    --auto-grid-gap: var(--space-400);
  }

  .service-card {
    --flow-space: var(--space-200);
    padding: var(--space-500);
    background-color: var(--clr-surface-muted);
    border-radius: var(--radius-inner);
  }

  .service-card__title {
    color: var(--clr-text);
    font-size: var(--text-heading-4);
    font-weight: var(--fw-medium);
  }

  /* Flat callout: a leading icon disc (the AppDetailRow treatment) instead of a nested tinted box. */
  .service-note {
    display: grid;
    grid-template-columns: var(--control-size-icon) minmax(0, 1fr);
    column-gap: var(--space-400);
    max-inline-size: var(--measure-readable);
    color: var(--clr-text);
  }

  .service-note__icon {
    display: grid;
    place-items: center;
    inline-size: var(--control-size-icon);
    block-size: var(--control-size-icon);
    border-radius: var(--radius-pill);
    color: var(--clr-primary-500);
    background: var(--clr-primary-100);
  }

  .service-note__text {
    --flow-space: var(--space-200);
    align-self: center;
    font-size: var(--text-body);
    line-height: var(--lh-body);
  }

  @media (width < 30em) {
    .service-note {
      display: block;
    }

    .service-note__icon {
      display: none;
    }
  }
}

@layer exceptions {
  /* Long service CTA labels must wrap on narrow screens instead of widening the grid. */
  .service-page :deep(.button) {
    padding-block: var(--space-200);
    line-height: var(--lh-snug);
    text-align: center;
    white-space: normal;
  }
}
</style>
