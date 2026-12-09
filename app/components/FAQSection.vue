<script setup lang="ts">
type FaqItem = { question: string; answer: string };

const props = defineProps<{
  items?: FaqItem[];
  title?: string;
  description?: string;
}>();

const defaultItems: FaqItem[] = [
  {
    question: "What services does Harmony Roosters provide?",
    answer:
      "Harmony Roosters is a licensed foster home and home care provider serving individuals with developmental disabilities on Florida's Suncoast. We provide Residential Habilitation (ResHab) services through the APD iBudget Waiver program, including support with daily living, personal care, medication reminders, community integration, and skilled overnight care for consumers with complex medical needs.",
  },
  {
    question: "What is the APD iBudget Waiver, and do you accept it?",
    answer:
      "The APD iBudget Waiver is a Florida Medicaid home- and community-based services program administered by AHCA and APD, with provider enrollment and claims handled through FLMMIS. Harmony Roosters is an enrolled iBudget Waiver provider, and we currently accept new consumers whose services are funded through the waiver.",
  },
  {
    question: "Who can benefit from your services?",
    answer:
      "Our services are designed for individuals with developmental disabilities who need support with daily living, whether in a licensed foster home setting or through in-home Residential Habilitation. This includes consumers with complex medical needs such as tracheostomy care, supplemental oxygen, or CPAP therapy.",
  },
  {
    question: "How do you create a care plan?",
    answer:
      "Every consumer’s plan starts with an assessment of their needs, routines, medical requirements, and goals, developed in coordination with the consumer’s support coordinator and APD guidelines. Plans are documented daily and adjusted as needs change, with regular progress notes and required APD compliance documentation.",
  },
  {
    question: "Are your caregivers screened and trained?",
    answer:
      "Yes. All direct care staff complete Level 2 background screening as required by APD and the state of Florida, along with training specific to each consumer’s care needs, including specialized training for medical equipment such as tracheostomies and oxygen support when applicable.",
  },
  {
    question: "What is a licensed foster home, and how is it different from a group home?",
    answer:
      "A licensed foster home provides a family-style living environment for individuals with developmental disabilities, licensed and monitored by APD. It differs from larger group home settings in that it typically serves fewer individuals in a more home-like setting, with regular oversight from APD’s Residential Licensing and Monitoring team.",
  },
  {
    question: "How often can a caregiver or direct care staff visit?",
    answer:
      "Scheduling depends on each consumer’s approved iBudget Waiver services and support plan, ranging from scheduled Residential Habilitation shifts to overnight skilled nursing support. Contact us to discuss availability based on your loved one’s specific waiver allocation.",
  },
  {
    question: "Do you accept Medicare or private insurance?",
    answer:
      "No. Harmony Roosters is not a Medicare-certified home health agency and does not bill private insurance. Authorized services are funded through Florida Medicaid’s APD iBudget Waiver, a fee-for-service program administered by AHCA and APD rather than a Medicaid managed-care health plan.",
  },
  {
    question: "How much does care cost?",
    answer:
      "Services are funded through each consumer’s approved APD iBudget Waiver allocation rather than private hourly billing. There is no out-of-pocket cost to eligible waiver consumers for authorized services. Contact us to discuss your loved one’s waiver budget and how our services fit within it.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve Florida's Suncoast. Contact our team to confirm availability for your specific location.",
  },
  {
    question: "How do I get started with Harmony Roosters?",
    answer:
      "If your loved one already has an approved iBudget Waiver and a support coordinator, we can begin the enrollment process directly. If you’re new to the waiver, we can help point you toward APD’s application process and answer questions about how our services work once approved.",
  },
];

const accordionItems = computed(() => props.items ?? defaultItems);
</script>

<template>
  <section id="faq" class="faq-section panel wrapper split">
    <section-header class="faq-section__intro">
      <template #title>
        <template v-if="title">{{ title }}</template>
        <template v-else>
          <span>Frequently</span> Asked
          <span>Questions, Answered</span>
        </template>
      </template>
      <template #description>
        {{ description ?? "Find answers to common questions about our services" }}
      </template>
    </section-header>
    <div class="faq-section__list">
      <AppAccordion v-for="item in accordionItems" :key="item.question" :question="item.question">
        <p>{{ item.answer }}</p>
      </AppAccordion>
    </div>
  </section>
</template>

<style scoped>
@layer blocks {
  .faq-section {
    --split-gap: var(--space-layout);
    --split-columns: minmax(0, 1fr) minmax(0, 1.2fr);
  }

  .faq-section__intro {
    --flow-space: var(--space-400);
    align-self: start;
  }

  .faq-section__list {
    min-inline-size: 0;
    border-block-end: var(--border-width) solid var(--clr-border);
  }
}
</style>
