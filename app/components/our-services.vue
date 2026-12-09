<script setup lang="ts">
import { APD_WAIVER_APPLICATION } from "@constants/services";

type Service = {
  title: string;
  text: string;
  href: string;
  featured?: boolean;
};

const services: Service[] = [
  {
    title: "Personal Supports",
    text: "Help with daily living, companionship, and light household tasks.",
    href: "/services/personal-supports",
  },
  {
    title: "Respite",
    text: "Short-term relief care to give primary caregivers a break.",
    href: "/services/respite-care",
  },
  {
    title: "Nursing",
    text: "Skilled medical care and health management at home.",
    href: "/services/nursing-care",
  },
  {
    title: "Foster Home",
    text: "24/7 family-style living with personalized support.",
    href: "/services/foster-home",
    featured: true,
  },
];
</script>

<template>
  <AppPanel id="our-services" class="split wrapper region" aria-labelledby="our-services-title">
    <SectionHeader id="our-services-title">
      <template #title>Our Services</template>
      <template #description>
        For families managing limited local options, Harmony Roosters provides individualized
        assistance for clients with developmental disabilities in the Suncoast of Florida, designed
        to promote independence, dignity, safety, and meaningful participation in daily life.
      </template>
      <p id="services-waiver-hint">
        New to the waiver? Start with Florida’s Agency for Persons with Disabilities (APD).
      </p>
      <AppButton
        :href="APD_WAIVER_APPLICATION.href"
        variant="secondary"
        size="small"
        aria-describedby="services-waiver-hint"
        data-wrap
      >
        {{ APD_WAIVER_APPLICATION.label }}
        <template #icon-end><AppIcon name="lucide:arrow-right" /></template>
      </AppButton>
    </SectionHeader>

    <ul class="services-grid auto-grid" role="list">
      <li
        v-for="item in services"
        :key="item.title"
        class="service flow"
        :data-featured="item.featured ? 'true' : undefined"
      >
        <h3 class="service-title">{{ item.title }}</h3>
        <p class="service-text">{{ item.text }}</p>
        <NuxtLink class="service-link" :to="item.href">
          Learn More<span class="visually-hidden"> about {{ item.title }}</span>
        </NuxtLink>
      </li>
    </ul>
  </AppPanel>
</template>

<style scoped>
@layer blocks {
  .services-grid {
    --auto-grid-min: 13rem;
    --auto-grid-gap: var(--space-450);
  }

  .service {
    --flow-space: var(--space-300);
    padding: var(--space-500);
    background-color: var(--clr-surface-muted);
    border-radius: var(--radius-inner);
  }

  .service-title {
    font-size: var(--text-heading-3);
    font-weight: var(--fw-regular);
    color: var(--clr-primary-500);
  }

  .service-link {
    display: inline-flex;
    align-items: center;
    min-block-size: var(--touch-target);
    color: inherit;
    font-size: var(--text-small);
    text-underline-offset: 0.2em;
  }

  .service-text {
    color: var(--clr-text-muted);
  }
}

@layer exceptions {
  .service[data-featured="true"] {
    background-color: var(--clr-primary-500);
    color: var(--clr-neutral-100);
  }

  .service[data-featured="true"] .service-title,
  .service[data-featured="true"] .service-text {
    color: inherit;
  }
}
</style>
