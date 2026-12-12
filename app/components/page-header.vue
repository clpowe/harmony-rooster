<script setup lang="ts">
import { CONTACT_PHONE } from "@constants/business";
import { APD_WAIVER_APPLICATION } from "@constants/services";

const navLinks = [
  { label: "Our Services", to: "/#our-services" },
  { label: "About Us", to: "/#about-us" },
  { label: "Courses", to: "/courses" },
  { label: "FAQ", to: "/#faq" },
];

const route = useRoute();
const isOpen = ref(false);

// Hash links all resolve to "/", so RouterLink's exact-active check would mark every one current.
const isCurrent = (to: string) => route.fullPath === to;

const closeNav = () => {
  isOpen.value = false;
};

watch(() => route.fullPath, closeNav);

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

    & ul {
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

  @media (width >= 70em) {
    .nav-toggle {
      display: none;
    }

    .primary-nav {
      display: flex;
      align-items: center;
      gap: var(--space-600);

      & ul {
        flex-direction: row;
        gap: var(--space-500);
      }
    }
  }
}
</style>
