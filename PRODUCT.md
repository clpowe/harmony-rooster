# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: families and guardians** of children and adults with developmental disabilities on Florida's Suncoast who need home or residential support funded through the APD iBudget Waiver. They often arrive stressed and short on time: a loved one's needs have changed, a caregiver is burning out, or they are working through the waiver system for the first time. Their job is to figure out whether Harmony Roosters can help, whether the waiver covers it, and how to start. Their APD support coordinator is often part of that decision.

**Secondary: direct-care professionals** who need the Medication Administration Provider Training required by Florida Rule 65G-7. They browse scheduled course sessions, pick a date, and register and pay online.

## Product Purpose

Harmony Roosters, LLC is a locally owned care provider serving individuals with developmental disabilities. It offers in-home and licensed foster home support so people can live with more independence, and families can trust the care their loved one gets. The site exists to turn a family's first visit into a call, a contact-form message, or an APD application, and to let caregivers register for training without help.

Success: families understand the services and waiver funding well enough to reach out, and course registrants finish checkout with a confirmed registration.

## Positioning

Founder-run and local. Derek and Cynthia Robinson started the company because they saw how hard it was for families to find reliable, respectful support. Families deal with the owners, not a distant agency. Care starts with listening and is built around each person's routines, preferences, abilities, and goals.

## Operating Context

- Funding runs through Florida Medicaid's APD iBudget Waiver (administered by AHCA and APD). Harmony Roosters is an enrolled provider, does not accept Medicare or private insurance, and has no out-of-pocket cost for authorized waiver services.
- Families new to the waiver are pointed to APD's application (`https://applynow.apd.myflorida.com/`). Families who already have a waiver and a support coordinator can begin enrollment directly.
- Primary contact is phone (813-434-0447) and the site contact form.
- Courses: Airtable holds courses, sessions, and seats. Stripe Checkout takes payment. Confirmation comes from the fulfillment record, not payment status. Domain terms are defined in `CONTEXT.md`.

## Capabilities and Constraints

- Services, each with its own page (`shared/constants/services.ts`): Personal Supports, Respite Care, Nursing Services, Foster Home (24/7 family-style living).
- Serves consumers with complex medical needs (tracheostomy care, supplemental oxygen, CPAP) and offers overnight skilled nursing support.
- Licensed foster home, monitored by APD's Residential Licensing and Monitoring team.
- All direct-care staff complete Level 2 background screening plus training specific to each consumer's needs.
- Service area: Florida's Suncoast, specifically Hillsborough, Pinellas, Pasco, Manatee, and Sarasota counties. The live FAQ still says only "Florida's Suncoast"; the county list is confirmed, so it can be used.
- Ages served: children and adults. The homepage title and hero currently say "adults with disabilities", which understates who is served. Flag this when working on those surfaces, but ask before changing the copy.
- Stack: Nuxt + TypeScript, Airtable, Stripe, Resend email, PostHog, deployed on Vercel.
- Terminology: the FAQ and waiver context say "consumer" and "individuals with developmental disabilities". The service pages say "individual" and "loved one".

## Brand Commitments

- Name: **Harmony Roosters, LLC** (plural "Roosters"). Rooster mark and wordmark live in `public/brand/` (light and dark, SVG and PNG). The hero uses the rooster seal SVG inline.
- Tagline in use: "Care you can trust."
- Voice: warm, plain, respectful, and person-first. It explains waiver terms instead of assuming the reader knows them.

## Evidence on Hand

- The user confirmed that all current site copy is accurate: homepage, FAQ, about section, the four service pages, and the courses pages.
- Founders' quote and story (Derek & Cynthia Robinson) in `app/components/about-us.vue`.
- Real photography: `public/caregiver-and-senior-woman-laughing-together.webp`, `public/about-us.webp`, `public/personal-supports-cooking-at-home.webp`, `public/respite-care-train-track-at-home.webp`.
- **Missing; do not fabricate:** photos for Nursing Services and Foster Home (they use `/Placeholder.jpg`), founder photos (the team section will feature only Derek and Cynthia Robinson; `meet-our-team.vue` is a stub with placeholders, and the user will supply real photos later. Don't add other staff), client or family testimonials, reviews, ratings, outcome statistics, accreditations beyond the facts above, and pricing.

## Product Principles

1. **Lead with the founders.** The owner-run, local relationship is the differentiator. Make it visible rather than burying it behind generic agency language.
2. **Make the waiver path obvious.** Most families won't know how iBudget funding works. Every service surface should make clear who qualifies, what it costs (nothing out of pocket for authorized services), and the next step.
3. **Dignity before need.** Describe people by their goals, routines, and choices, never as cases or burdens.
4. **Families first, training second.** Course registration gets its own clear path but never competes with the care inquiry on shared surfaces.
5. **Only claim what's true.** Regulated, Medicaid-funded care cannot afford invented proof. Leave a gap visible rather than filling it with made-up testimonials, numbers, or credentials.

## Accessibility & Inclusion

The audience includes people with disabilities, older family caregivers, and people reading on phones under stress. The site has a public accessibility statement (`app/pages/privacy-accessibility.vue`), and the design system checks contrast against WCAG 2.2 criteria. Treat WCAG 2.2 AA as the floor: plain language, generous touch targets, and full keyboard and screen-reader support, including the course registration and checkout flow.
