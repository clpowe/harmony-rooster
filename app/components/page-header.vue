<script setup lang="ts">
import { CONTACT_PHONE } from "@constants/business";
import { APD_WAIVER_APPLICATION, SERVICES, servicePath } from "@constants/services";

const SERVICES_HUB = "/#our-services";

// Rendered in the server HTML on every page so crawlers find each service URL.
const serviceLinks = SERVICES.map((service) => ({
  label: service.name,
  summary: service.summary,
  to: servicePath(service.slug),
}));

const navLinks = [
  { label: "About Us", to: "/#about-us" },
  { label: "Courses", to: "/courses" },
  { label: "FAQ", to: "/#faq" },
];

const route = useRoute();
const isOpen = ref(false);

// Hash links all resolve to "/", so RouterLink's exact-active check would mark every one current.
const isCurrent = (to: string) => route.fullPath === to;
const isServicesSection = computed(
  () => route.fullPath === SERVICES_HUB || route.path.startsWith("/services/"),
);

const closeNav = () => {
  isOpen.value = false;
};

// Desktop services popover: opens on hover (CSS) or via the toggle button (click/keyboard).
const servicesMenu = ref<HTMLElement | null>(null);
const servicesToggle = ref<HTMLButtonElement | null>(null);
const isServicesOpen = ref(false);

const closeServices = (restoreFocus = false) => {
  if (!isServicesOpen.value) return;
  isServicesOpen.value = false;
  if (restoreFocus) servicesToggle.value?.focus();
};

const onServicesFocusOut = (event: FocusEvent) => {
  const next = event.relatedTarget as Node | null;
  if (!next || !servicesMenu.value?.contains(next)) closeServices();
};

const onDocumentPointerDown = (event: PointerEvent) => {
  if (!servicesMenu.value?.contains(event.target as Node)) closeServices();
};

watch(isServicesOpen, (open) => {
  if (open) document.addEventListener("pointerdown", onDocumentPointerDown);
  else document.removeEventListener("pointerdown", onDocumentPointerDown);
});

onBeforeUnmount(() => document.removeEventListener("pointerdown", onDocumentPointerDown));

watch(
  () => route.fullPath,
  () => {
    closeNav();
    closeServices();
  },
);

// Dialog is mobile-only; dismiss it if the viewport grows into the inline nav.
onMounted(() => {
  const mq = window.matchMedia("(width >= 70em)");
  const onChange = (e: MediaQueryListEvent) => e.matches && closeNav();
  mq.addEventListener("change", onChange);
  onBeforeUnmount(() => mq.removeEventListener("change", onChange));
});
</script>

<template>
  <header class="page-header">
    <div class="wrapper page-header-layout">
      <NuxtLink to="/" class="logo" aria-label="Harmony Roosters home">
        <SvgoIconRooster class="logo-mark" :fontControlled="false" aria-hidden="true" />
        <SvgoIconWordmark class="logo-wordmark" filled :fontControlled="false" aria-hidden="true" />
      </NuxtLink>

      <button
        class="nav-toggle"
        type="button"
        aria-haspopup="dialog"
        :aria-expanded="isOpen ? 'true' : 'false'"
        @click="isOpen = true"
      >
        <AppIcon name="lucide:menu" />
        <span class="visually-hidden">Menu</span>
      </button>

      <nav class="primary-nav" aria-label="Primary">
        <ul role="list">
          <li
            ref="servicesMenu"
            class="nav-menu"
            :data-open="isServicesOpen || undefined"
            @focusout="onServicesFocusOut"
            @keydown.esc="closeServices(true)"
          >
            <div class="nav-menu-trigger">
              <NuxtLink
                :to="SERVICES_HUB"
                class="nav-link"
                :aria-current="isServicesSection ? 'page' : undefined"
              >
                Our Services
              </NuxtLink>
              <button
                ref="servicesToggle"
                class="nav-menu-toggle"
                type="button"
                aria-controls="services-menu"
                :aria-expanded="isServicesOpen ? 'true' : 'false'"
                @click="isServicesOpen = !isServicesOpen"
              >
                <AppIcon name="lucide:chevron-down" />
                <span class="visually-hidden">Show service pages</span>
              </button>
            </div>
            <div id="services-menu" class="nav-menu-panel">
              <ul role="list" class="nav-menu-list">
                <li v-for="service in serviceLinks" :key="service.to">
                  <NuxtLink
                    :to="service.to"
                    class="nav-menu-link"
                    :aria-current="route.path === service.to ? 'page' : undefined"
                  >
                    <span class="nav-menu-name">{{ service.label }}</span>
                    <span class="nav-menu-summary">{{ service.summary }}</span>
                  </NuxtLink>
                </li>
              </ul>
            </div>
          </li>
          <li v-for="link in navLinks" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="nav-link"
              :aria-current="isCurrent(link.to) ? 'page' : undefined"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>

        <div class="nav-actions cluster">
          <AppButton :href="APD_WAIVER_APPLICATION.href" data-wrap>
            <template #icon-start><AppIcon name="lucide:clipboard-pen-line" /></template>
            {{ APD_WAIVER_APPLICATION.label }}
          </AppButton>
          <AppButton :href="CONTACT_PHONE.href" variant="accent">
            <template #icon-start><AppIcon name="lucide:phone" /></template>
            {{ CONTACT_PHONE.label }}
          </AppButton>
        </div>
      </nav>

      <AppNavDialog v-model="isOpen" label="Menu">
        <nav aria-label="Mobile">
          <ul role="list" class="u-list-reset">
            <li>
              <NuxtLink
                :to="SERVICES_HUB"
                class="nav-link"
                :aria-current="route.fullPath === SERVICES_HUB ? 'page' : undefined"
                @click="closeNav"
              >
                Our Services
              </NuxtLink>
              <ul role="list" class="u-list-reset nav-sublist">
                <li v-for="service in serviceLinks" :key="service.to">
                  <NuxtLink
                    :to="service.to"
                    class="nav-link"
                    :aria-current="route.path === service.to ? 'page' : undefined"
                    @click="closeNav"
                  >
                    {{ service.label }}
                  </NuxtLink>
                </li>
              </ul>
            </li>
            <li v-for="link in navLinks" :key="link.to">
              <NuxtLink
                :to="link.to"
                class="nav-link"
                :aria-current="isCurrent(link.to) ? 'page' : undefined"
                @click="closeNav"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>
        <hr class="nav-divider" />
        <div class="nav-actions cluster">
          <AppButton
            class="u-width-full"
            :href="APD_WAIVER_APPLICATION.href"
            data-wrap
            @click="closeNav"
          >
            <template #icon-start><AppIcon name="lucide:clipboard-pen-line" /></template>
            {{ APD_WAIVER_APPLICATION.label }}
          </AppButton>
          <AppButton class="u-width-full" :href="CONTACT_PHONE.href" variant="accent">
            <template #icon-start><AppIcon name="lucide:phone" /></template>
            {{ CONTACT_PHONE.label }}
          </AppButton>
        </div>
      </AppNavDialog>
    </div>
  </header>
</template>

<style scoped>
@layer blocks {
  /* Block · page-header */
  .page-header {
    padding-block: var(--space-400);
  }

  .page-header-layout {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-400);
  }

  /* Block · logo */
  .logo {
    display: inline-flex;
    align-items: center;
    gap: var(--space-200);
    text-decoration: none;
    font-weight: var(--fw-bold);
    font-size: var(--text-caption);
    line-height: 1;
    text-transform: uppercase;
    color: var(--clr-primary-500);

    & svg,
    & img {
      inline-size: 2rem;
      block-size: auto;
    }

    & .logo-mark {
      fill: currentColor;
    }

    & .logo-wordmark {
      inline-size: auto;
      block-size: 2rem;
    }
  }

  /* Block · nav-toggle */
  .nav-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    inline-size: var(--touch-target);
    block-size: var(--touch-target);
    padding: 0;
    color: var(--clr-primary-500);
    background: var(--clr-surface);
    border: var(--border-width) solid var(--clr-border);
    border-radius: var(--radius-pill);
    cursor: pointer;
  }

  /* Keep the dialog until the full navigation fits in one row. */
  .primary-nav {
    display: none;

    & > ul {
      display: flex;
      margin: 0;
      padding: 0;
      list-style: none;
    }
  }

  .nav-divider {
    margin: 0;
    border: 0;
    border-block-start: var(--border-width) solid var(--clr-border);
  }

  .nav-link {
    display: inline-flex;
    align-items: center;
    min-block-size: var(--touch-target);
    font-size: var(--text-caption);
    color: var(--clr-text);
    text-decoration: none;

    &:hover,
    &[aria-current="page"] {
      color: var(--clr-primary-500);
      text-decoration: underline;
      text-decoration-color: var(--clr-accent-400);
      text-decoration-thickness: 2px;
    }
  }

  /* Mobile: services always listed under their parent link. */
  .nav-sublist {
    margin-block-end: var(--space-200);
    padding-inline-start: var(--space-400);
    border-inline-start: var(--border-width) solid var(--clr-border);
  }

  /* Block · nav-menu (desktop services popover) */
  .nav-menu {
    position: relative;
  }

  .nav-menu-trigger {
    display: flex;
    align-items: center;
  }

  .nav-menu-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    inline-size: 1.75rem;
    block-size: var(--touch-target);
    padding: 0;
    color: var(--clr-text);
    background: none;
    border: 0;
    cursor: pointer;

    & :deep(svg) {
      transition: transform var(--duration-fast) var(--ease-standard);
    }

    &:hover {
      color: var(--clr-primary-500);
    }
  }

  .nav-menu-panel {
    position: absolute;
    inset-block-start: 100%;
    inset-inline-start: 50%;
    z-index: 20;
    inline-size: 22rem;
    /* Transparent gap keeps hover alive while the pointer moves into the panel. */
    padding-block-start: var(--space-200);
    translate: -50% var(--space-200);
    opacity: 0;
    visibility: hidden;
    transition:
      opacity var(--duration-fast) var(--ease-standard),
      translate var(--duration-fast) var(--ease-standard),
      visibility 0s linear var(--duration-fast);
  }

  .nav-menu-list {
    display: grid;
    gap: var(--space-100);
    margin: 0;
    padding: var(--space-200);
    list-style: none;
    background-color: var(--clr-surface);
    border: var(--border-width) solid var(--clr-border);
    border-radius: var(--radius-card);
    box-shadow: var(--shadow-200);
  }

  .nav-menu-link {
    display: grid;
    gap: var(--space-100);
    padding: var(--space-300);
    color: var(--clr-text);
    text-decoration: none;
    border-radius: var(--radius-inner);

    &:hover,
    &:focus-visible,
    &[aria-current="page"] {
      background-color: var(--clr-surface-muted);
    }

    &:hover .nav-menu-name,
    &[aria-current="page"] .nav-menu-name {
      color: var(--clr-primary-500);
    }
  }

  .nav-menu-name {
    font-size: var(--text-caption);
    font-weight: var(--fw-bold);
  }

  .nav-menu-summary {
    font-size: var(--text-caption);
    line-height: 1.4;
    color: var(--clr-text-muted);
  }

  .nav-menu[data-open] .nav-menu-panel {
    translate: -50% 0;
    opacity: 1;
    visibility: visible;
    transition-delay: 0s;
  }

  .nav-menu[data-open] .nav-menu-toggle :deep(svg) {
    transform: rotate(180deg);
  }

  @media (hover: hover) {
    .nav-menu:hover .nav-menu-panel {
      translate: -50% 0;
      opacity: 1;
      visibility: visible;
      /* Short delay before showing avoids flashing it on pass-through. */
      transition-delay: 80ms, 80ms, 0s;
    }

    .nav-menu:hover .nav-menu-toggle :deep(svg) {
      transform: rotate(180deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .nav-menu-panel {
      translate: -50% 0;
    }
  }

  @media (width >= 70em) {
    .nav-toggle {
      display: none;
    }

    .primary-nav {
      display: flex;
      align-items: center;
      gap: var(--space-600);

      & > ul {
        flex-direction: row;
        gap: var(--space-500);
      }
    }
  }
}
</style>
