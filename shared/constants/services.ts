import type { ServicePageContent, ServiceSlug } from "../types/services";

// Content review before publishing: verify licensing, nursing capabilities, ages served,
// respite settings and scheduling, foster home capacity, iBudget participation, service-area
// boundaries and the real intake process. Placeholder images need replacing.

export const APD_WAIVER_APPLICATION = {
  label: "Apply for the APD iBudget Waiver",
  href: "https://applynow.apd.myflorida.com/",
} as const;
export const CONTACT_PHONE = { label: "813-434-0447", href: "tel:+18134340447" } as const;

const PERSONAL_SUPPORTS_INQUIRY_LABEL = "Ask us about Personal Supports";

const placeholderImage = {
  src: "/Placeholder.jpg",
  width: 360,
  height: 360,
};

export const SERVICES: ServicePageContent[] = [
  {
    slug: "personal-supports",
    name: "Personal Supports",
    summary: "Help with daily living, personal care, and community participation.",
    seoTitle: "Personal Supports on Florida’s Suncoast",
    metaDescription:
      "Personal supports for individuals with developmental disabilities on Florida’s Suncoast. Explore daily living assistance and request services.",
    heading: "Personal Support Services on Florida’s Suncoast",
    lede: [
      "Personal supports help individuals with developmental disabilities manage everyday activities, build independence, and take part in community life.",
      "If your loved one has an approved iBudget Waiver, tell us what support they need and ask about availability.",
    ],
    primaryCta: PERSONAL_SUPPORTS_INQUIRY_LABEL,
    image: {
      src: "/personal-supports-cooking-at-home.webp",
      width: 1024,
      height: 1024,
      alt: "A man slices a bell pepper in his kitchen while his support professional rinses greens beside him.",
    },
    sections: [
      {
        id: "what-are-personal-supports",
        title: "What Are Personal Support Services?",
        intro: "Nonmedical help with daily living, built around individual goals.",
        body: [
          "Personal supports are nonmedical services that help a person complete activities of daily living (ADLs) such as bathing, dressing, eating, and getting through the day’s routines. They are different from nursing services, which involve clinical care from licensed nurses.",
          "We work around each person’s routines, preferences, and goals so support feels familiar. The aim is to help someone keep the skills they have, build new ones, and live as independently as their needs allow.",
        ],
      },
      {
        id: "what-personal-supports-include",
        title: "What Our Personal Support Services Include",
        intro: "Activities depend on each person’s needs and authorized service plan.",
        items: [
          {
            title: "Personal care",
            text: "Assistance with bathing, dressing, grooming, and personal hygiene.",
          },
          {
            title: "Meals",
            text: "Help with meal preparation and assistance with eating when needed.",
          },
          {
            title: "Daily routines",
            text: "Support with daily schedules and household responsibilities.",
          },
          {
            title: "Supervision",
            text: "Nonmedical supervision and support throughout the day.",
          },
          {
            title: "Community participation",
            text: "Help getting out into the community and staying socially engaged.",
          },
          {
            title: "Independent living skills",
            text: "Building and maintaining the skills needed for everyday independence.",
          },
        ],
      },
      {
        id: "who-can-benefit",
        title: "Who Can Benefit From Personal Support Services?",
        intro: "Individuals who need help with everyday activities at home.",
        body: [
          "Personal supports are designed for individuals with developmental disabilities who need assistance with everyday activities, whether they live with family or in their own home.",
          "The type and amount of support depends on the person’s care needs, individual goals, and living arrangement. These are reviewed together with the individual, their family, and their support coordinator.",
        ],
      },
      {
        id: "independence-and-quality-of-life",
        title: "Supporting Independence and Quality of Life",
        intro: "Support that respects personal choice and builds lasting routines.",
        items: [
          {
            title: "Skills",
            text: "Maintaining existing skills and working toward new ones at a comfortable pace.",
          },
          {
            title: "Meaningful activity",
            text: "Participating in activities that matter to the individual.",
          },
          {
            title: "Choice and dignity",
            text: "Supporting personal preferences and decisions in daily life.",
          },
          {
            title: "Sustainable routines",
            text: "Creating daily routines the individual and family can rely on.",
          },
        ],
      },
      {
        id: "getting-started",
        title: "How to Get Started With Personal Supports",
        intro: "From first conversation to service arrangements.",
        steps: [
          {
            title: "Reach out",
            text: "Call or send us a message about the support you’re looking for.",
          },
          {
            title: "Share needs",
            text: "Tell us about daily routines, care needs, and goals.",
          },
          {
            title: "Check funding",
            text: "Confirm iBudget Waiver enrollment and service authorization with your support coordinator.",
          },
          {
            title: "Arrange services",
            text: "Discuss scheduling, availability, and how support will begin.",
          },
        ],
        body: [
          "Already have an approved iBudget Waiver? Message us about care and availability. If you need to apply for the waiver, start with Florida’s Agency for Persons with Disabilities (APD).",
        ],
        link: APD_WAIVER_APPLICATION,
        cta: { label: PERSONAL_SUPPORTS_INQUIRY_LABEL, href: "#contact" },
      },
    ],
    faqTitle: "Personal Support Services FAQs",
    faqs: [
      {
        question:
          "What do personal support services include for adults with developmental disabilities?",
        answer:
          "Personal supports can include help with bathing, dressing, meals, personal hygiene, supervision, and daily living skills. The specific activities depend on an individual’s needs and authorized service plan.",
      },
      {
        question: "Can someone receive personal support services while living with family?",
        answer:
          "Yes. Personal supports may be provided to eligible individuals living in a family home or their own residence, subject to applicable program requirements.",
      },
      {
        question: "Does Florida Medicaid cover personal support services?",
        answer:
          "Personal Supports is a covered service under Florida’s iBudget waiver for eligible individuals. Coverage and service hours depend on authorization and applicable program requirements.",
      },
      {
        question: "Can personal support services help someone participate in community activities?",
        answer:
          "Yes. When included in the individual’s support plan, personal supports may help with community participation and the development of greater independence.",
      },
      {
        question: "What is the difference between personal supports and nursing care?",
        answer:
          "Personal supports focus primarily on nonmedical assistance, supervision, and daily living skills. Nursing care involves clinical services provided by appropriately licensed nursing professionals.",
      },
      {
        question: "Can personal supports provide caregiver relief for an adult family member?",
        answer:
          "Under Florida’s iBudget program, certain respite-type needs for adults 21 and older may be addressed through Personal Supports, subject to eligibility and authorization.",
      },
      {
        question: "How can I request Personal Supports on Florida’s Suncoast?",
        answer:
          "Contact Harmony Roosters to discuss your needs and learn about the next steps for requesting services. Eligibility, funding, and provider availability should be confirmed as part of the process.",
      },
    ],
    closing: {
      title: "Get Personal Support Services on Florida’s Suncoast",
      text: "Personalized help with daily living that supports independence and keeps routines on track. Tell us what your loved one needs, and we’ll talk through the next steps.",
      cta: PERSONAL_SUPPORTS_INQUIRY_LABEL,
    },
    related: ["respite-care", "nursing-care", "foster-home"],
  },
  {
    slug: "respite-care",
    name: "Respite Care",
    summary: "Temporary supervision and support when a primary caregiver needs a break.",
    seoTitle: "Respite Care on Florida’s Suncoast",
    metaDescription:
      "Explore respite care for individuals with developmental disabilities on Florida’s Suncoast. Learn about caregiver relief and available support.",
    heading: "Respite Care Services on Florida’s Suncoast",
    lede: [
      "Respite care provides temporary supervision and support when a caregiver needs a break.",
    ],
    eligibility: {
      id: "who-qualifies",
      body: [
        "Under Florida’s iBudget waiver, Respite Care is generally for eligible people under 21 who live in their family home.",
        "For people 21 and older, Personal Supports may provide caregiver relief when authorized.",
      ],
      link: { label: "Learn about Personal Supports", href: servicePath("personal-supports") },
    },
    primaryCta: "Request Respite Care",
    image: {
      src: "/respite-care-train-track-at-home.webp",
      width: 1024,
      height: 1024,
      alt: "A boy builds a wooden train track with his respite caregiver while his mother heads out the front door.",
    },
    sections: [
      {
        id: "what-is-respite-care",
        title: "What Is Respite Care?",
        intro: "Short-term care that keeps support consistent while caregivers step away.",
        body: [
          "Respite care is short-term supportive care for an individual with a developmental disability. It covers the time when the person’s usual caregiver needs a break or cannot be there.",
          "It helps families maintain continuity of care during planned absences and certain brief emergencies, so the individual’s routines and safety are not interrupted.",
        ],
      },
      {
        id: "when-families-need-respite",
        title: "When Might a Family Need Respite Care?",
        intro: "Common situations. Funded respite still depends on eligibility and authorization.",
        items: [
          {
            title: "Appointments and errands",
            text: "A caregiver needs time for appointments or personal responsibilities.",
          },
          {
            title: "Caregiver illness",
            text: "Temporary illness or physical limitations affect the caregiver.",
          },
          {
            title: "Extra supervision",
            text: "The family needs short-term help with supervision.",
          },
          {
            title: "Planned absence",
            text: "A caregiver has a planned, brief absence.",
          },
          {
            title: "Temporary change",
            text: "The family needs a short-term alternative to its usual caregiving arrangement.",
          },
        ],
      },
      {
        id: "what-happens-during-respite",
        title: "What Happens During Respite Care?",
        intro: "The focus stays on the individual’s comfort, safety, and routines.",
        items: [
          {
            title: "Supervision and safety",
            text: "Attentive supervision suited to the individual’s needs.",
          },
          {
            title: "Familiar routines",
            text: "Help following established daily routines and schedules.",
          },
          {
            title: "Personal care",
            text: "Assistance with appropriate personal care during the visit.",
          },
          {
            title: "Engagement",
            text: "Familiar activities the individual enjoys.",
          },
          {
            title: "Caregiver updates",
            text: "Communication with caregivers before and after care.",
          },
        ],
      },
      {
        id: "arranging-respite",
        title: "How to Arrange Respite Care",
        intro: "What to expect and what to have ready.",
        steps: [
          {
            title: "Reach out",
            text: "Contact us to ask about respite options and current availability.",
          },
          {
            title: "Share details",
            text: "Have the individual’s needs, routines, and waiver information ready.",
          },
          {
            title: "Confirm authorization",
            text: "Review your loved one’s care needs, eligibility, and authorized services with your support coordinator.",
          },
          {
            title: "Schedule care",
            text: "Agree on the care setting, schedule, and notice needed before each visit.",
          },
        ],
        cta: { label: "Ask About Respite Availability", href: "#contact" },
      },
    ],
    faqTitle: "Respite Care FAQs",
    faqs: [
      {
        question: "What is respite care for a child with developmental disabilities?",
        answer:
          "Respite care provides temporary supportive care and supervision when a primary caregiver is briefly unavailable or unable to provide care. Services should reflect the individual’s specific needs.",
      },
      {
        question: "Does Florida Medicaid cover respite care for developmental disabilities?",
        answer:
          "Florida’s iBudget waiver includes Respite Care for eligible individuals under age 21. Coverage depends on enrollment, the individual’s living situation, and approved services.",
      },
      {
        question: "Is respite care available for adults with developmental disabilities?",
        answer:
          "Under Florida’s iBudget waiver, respite-type assistance for individuals 21 and older may be provided through Personal Supports rather than the standalone Respite Care service.",
      },
      {
        question: "Can respite care be arranged when a caregiver has an emergency?",
        answer:
          "Florida’s respite service framework includes certain brief emergency absences. Actual availability, scheduling, and authorization requirements must be verified with the provider.",
      },
      {
        question: "What is the difference between respite care and personal support services?",
        answer:
          "Respite care primarily addresses temporary caregiver unavailability, while personal supports focus on everyday nonmedical assistance and skill development. Under Florida’s waiver, the appropriate service category also depends on age and eligibility.",
      },
      {
        question: "How long can someone receive respite care?",
        answer:
          "The duration depends on the individual’s authorized services, needs, program limitations, and provider availability. Families should confirm permitted hours and scheduling before arranging care.",
      },
      {
        question:
          "Where can I find respite care for developmental disabilities on Florida’s Suncoast?",
        answer:
          "Harmony Roosters serves Florida’s Suncoast. Families can contact the organization to discuss respite service options and current availability.",
      },
    ],
    closing: {
      title: "Find Respite Care Support on Florida’s Suncoast",
      text: "Dependable supervision and continuity of care, so caregivers can step away with confidence. Ask us about respite options and availability.",
      cta: "Request Respite Care",
    },
    related: ["personal-supports", "nursing-care", "foster-home"],
  },
  {
    slug: "nursing-care",
    name: "Nursing Services",
    summary: "Clinical care and health management from licensed nurses.",
    seoTitle: "Nursing Care on Florida’s Suncoast",
    metaDescription:
      "Learn about nursing services for individuals with developmental disabilities on Florida’s Suncoast. Explore care options and request support.",
    heading: "Nursing Care on Florida’s Suncoast",
    lede: [
      "Harmony Roosters offers overnight skilled nursing for people with developmental disabilities. We support complex medical needs such as tracheostomy care, supplemental oxygen, and CPAP therapy.",
      "Our licensed nurses follow physician orders and coordinate care with your loved one’s family and healthcare providers.",
    ],
    primaryCta: "Inquire About Nursing Services",
    image: {
      src: "/nursing-services-blood-pressure-check-at-home.webp",
      width: 1200,
      height: 1200,
      alt: "A woman in a power wheelchair and her nurse watch a blood pressure monitor together at her dining table.",
    },
    sections: [
      {
        id: "nursing-and-health-support",
        title: "Nursing Care We Provide",
        intro:
          "Care depends on physician orders, service authorization, and what our nurses can provide.",
        items: [
          {
            title: "Health monitoring",
            text: "Health assessments and ongoing monitoring of the individual’s condition.",
          },
          {
            title: "Medication",
            text: "Medication administration and management as ordered.",
          },
          {
            title: "Chronic conditions",
            text: "Ongoing monitoring of chronic health conditions.",
          },
          {
            title: "Prescribed treatments",
            text: "Support for prescribed treatments, including complex needs such as tracheostomy care, supplemental oxygen, and CPAP therapy.",
          },
          {
            title: "Care communication",
            text: "Communication with physicians and other healthcare professionals.",
          },
          {
            title: "Caregiver education",
            text: "Education for caregivers related to approved care needs.",
          },
        ],
      },
      {
        id: "nursing-types",
        title: "Nursing Categories Under Florida’s iBudget Waiver",
        intro:
          "Ask your support coordinator which category is authorized in your loved one’s support plan.",
        items: [
          {
            title: "Skilled Nursing",
            text: "Part-time or intermittent services provided by licensed nurses.",
          },
          {
            title: "Private Duty Nursing",
            text: "Individualized, continuous nursing care for qualifying medical needs.",
          },
          {
            title: "Residential Nursing",
            text: "Nursing care provided in eligible licensed residential settings.",
          },
        ],
        // TODO(content review): confirm which nursing categories Harmony Roosters offers.
        body: [
          "Tell us what nursing care your loved one is authorized to receive so we can confirm whether we can provide it.",
        ],
      },
      {
        id: "what-are-nursing-services",
        title: "How Nursing and Personal Supports Work Together",
        body: [
          "Nursing addresses medical needs. Many people who receive nursing care also use Personal Supports for nonmedical help with daily routines and independent living.",
        ],
      },
      {
        id: "who-may-need-nursing",
        title: "Who May Need Nursing Support?",
        intro: "When developmental disabilities and medical needs overlap.",
        body: [
          "Developmental disabilities often coexist with medical conditions that require clinical monitoring or treatment, from medication management to respiratory support.",
          "The right type of nursing support depends on physician orders, the individual’s clinical needs, and the services authorized in their support plan.",
        ],
      },
      {
        id: "coordinating-care",
        title: "Coordinating Nursing Care With Families and Healthcare Providers",
        intro: "Clinical care that fits into the individual’s whole plan.",
        items: [
          {
            title: "Understanding needs",
            text: "Reviewing medical needs and existing care plans before care begins.",
          },
          {
            title: "Communication",
            text: "Staying in contact with physicians and caregivers.",
          },
          {
            title: "Consistent routines",
            text: "Keeping care routines consistent from visit to visit.",
          },
          {
            title: "Documentation",
            text: "Monitoring and documenting changes in condition.",
          },
          {
            title: "Coordinated services",
            text: "Working alongside the individual’s other support services.",
          },
        ],
      },
      {
        id: "requesting-nursing",
        title: "How to Request Nursing Services",
        intro: "What families should expect when they inquire.",
        steps: [
          {
            title: "Reach out",
            text: "Contact us to describe the individual’s nursing needs.",
          },
          {
            title: "Gather documents",
            text: "Have physician orders and current care information ready.",
          },
          {
            title: "Confirm authorization",
            text: "Confirm service authorization with your support coordinator.",
          },
          {
            title: "Review fit",
            text: "We assess whether we can meet the required level of clinical care.",
          },
        ],
        cta: { label: "Request Nursing Services", href: "#contact" },
      },
    ],
    faqTitle: "Nursing Services FAQs",
    faqs: [
      {
        question: "What nursing services are available for people with developmental disabilities?",
        answer:
          "Depending on the provider and approved care plan, nursing services may include clinical monitoring, medication administration, prescribed treatments, and other nursing interventions. The specific services must match the individual’s medical needs and the provider’s capabilities.",
      },
      {
        question: "What is the difference between skilled nursing and private duty nursing?",
        answer:
          "Skilled Nursing generally involves intermittent or part-time clinical care. Private Duty Nursing provides individualized continuous care when medically indicated and authorized.",
      },
      {
        question: "Can individuals with developmental disabilities receive nursing care at home?",
        answer:
          "Yes. Certain nursing services can be provided in a person’s home when eligibility, medical requirements, provider qualifications, and funding conditions are met.",
      },
      {
        question: "Does Florida’s iBudget waiver cover nursing services?",
        answer:
          "Florida’s iBudget waiver includes Skilled Nursing, Private Duty Nursing, and Residential Nursing. Authorization is based on the applicable program and clinical requirements.",
      },
      {
        question: "Is a physician’s order required for nursing care?",
        answer:
          "Covered nursing services commonly require a physician’s prescription or other appropriate medical documentation under the applicable program rules. Requirements should be confirmed for the specific service.",
      },
      {
        question: "Can nursing care and personal support services be provided together?",
        answer:
          "Individuals may have both medical and nonmedical support needs. Whether both services can be authorized depends on the individual’s support plan, clinical needs, and program rules.",
      },
      {
        question:
          "How do I request developmental disability nursing services on Florida’s Suncoast?",
        answer:
          "Contact Harmony Roosters to discuss the individual’s nursing needs and determine whether the organization provides the required level of clinical care.",
      },
    ],
    closing: {
      title: "Explore Nursing Care Options on Florida’s Suncoast",
      text: "Appropriate clinical support, careful health management, and close coordination with families and physicians. Tell us about your loved one’s nursing needs.",
      cta: "Inquire About Nursing Services",
    },
    related: ["personal-supports", "foster-home", "respite-care"],
  },
  {
    slug: "foster-home",
    name: "Foster Home",
    summary: "24/7 family-style living with personalized support.",
    seoTitle: "Foster Home Care in Riverview & Brandon, FL",
    metaDescription:
      "Explore family-style residential support for individuals with developmental disabilities in Riverview and Brandon, FL. Learn about daily care and living arrangements.",
    eyebrow: "Foster home",
    heading:
      "Foster Home Care for Individuals With Developmental Disabilities in Riverview and Brandon, FL",
    lede: [
      "Our licensed foster home offers 24/7 family-style living for individuals with developmental disabilities who need consistent daily support.",
      "Residents live in a stable, home-like setting with personalized assistance, dignity in daily routines, and opportunities to take part in household and community life.",
    ],
    primaryCta: "Inquire About Foster Home Placement",
    image: {
      ...placeholderImage,
      alt: "Placeholder image for foster home services.",
    },
    sections: [
      {
        id: "what-is-a-foster-home",
        title: "What Is a Developmental Disability Foster Home?",
        intro: "A licensed residential setting within Florida’s APD system.",
        body: [
          "In Florida’s developmental disability system, a foster home is a licensed residential setting where a small number of individuals live in a family-style environment and receive support suited to their needs. APD may use the terms foster home or group home for licensed residential settings.",
          "This is different from conventional child foster care. A developmental disability foster home is licensed and monitored by the Agency for Persons with Disabilities (APD) and focuses on the support needs of the people who live there.",
        ],
      },
      {
        id: "daily-life",
        title: "What Daily Life Looks Like in a Foster Home",
        intro: "A home first, with support woven into everyday life.",
        items: [
          {
            title: "Daily routines",
            text: "Personalized assistance with the routines that shape each day.",
          },
          {
            title: "Personal care",
            text: "Support with hygiene and personal care, provided with dignity.",
          },
          {
            title: "Meals and household",
            text: "Shared meals and household activities.",
          },
          {
            title: "Recreation",
            text: "Social activities and recreation at home and nearby.",
          },
          {
            title: "Community",
            text: "Help participating in community life.",
          },
          {
            title: "Supervision",
            text: "Ongoing supervision and assistance around the clock.",
          },
        ],
      },
      {
        id: "personalized-support",
        title: "Personalized Support in a Family-Style Environment",
        intro: "Each resident’s needs, preferences, and goals guide their support.",
        items: [
          {
            title: "Daily living skills",
            text: "Practicing the skills needed for everyday life.",
          },
          {
            title: "Personal choice",
            text: "Respecting individual choices and personal routines.",
          },
          {
            title: "Household roles",
            text: "Participating in household responsibilities.",
          },
          {
            title: "Community involvement",
            text: "Meaningful involvement in the wider community.",
          },
          {
            title: "Family communication",
            text: "Staying in contact with families and support coordinators.",
          },
        ],
      },
      {
        id: "residential-habilitation",
        title: "Residential Habilitation and Developmental Disability Support",
        intro: "The setting and the services within it are separate things.",
        body: [
          "Residential Habilitation is a service that helps individuals develop, maintain, or improve the skills they need for daily living, such as personal care, household tasks, and social and community skills.",
          "The foster home is the place a person lives. Residential Habilitation and any other services they receive there are authorized separately through their support plan under the APD iBudget Waiver.",
        ],
      },
      {
        id: "eligibility",
        title: "Who May Be Eligible for Foster Home Services?",
        intro: "Placement depends on several factors, reviewed before any decision.",
        items: [
          {
            title: "Support needs",
            text: "The individual’s support and supervision needs.",
          },
          {
            title: "Setting",
            text: "Whether a family-style residential setting is appropriate.",
          },
          {
            title: "Program requirements",
            text: "Applicable age and program requirements.",
          },
          {
            title: "Funding",
            text: "Funding and service authorization.",
          },
          {
            title: "Home capabilities",
            text: "Compatibility with what the home can provide.",
          },
          {
            title: "Capacity",
            text: "Current residential openings.",
          },
        ],
        body: ["Admission and availability are confirmed only after this review is complete."],
      },
      {
        id: "placement-process",
        title: "How the Residential Placement Process Works",
        intro: "The steps families can expect.",
        steps: [
          {
            title: "Initial inquiry",
            text: "Contact us about residential services.",
          },
          {
            title: "Discuss needs",
            text: "Talk through the individual’s needs, routines, and goals.",
          },
          {
            title: "Review funding",
            text: "Review eligibility and funding with your support coordinator.",
          },
          {
            title: "Assess fit",
            text: "Assess whether the home is a suitable setting.",
          },
          {
            title: "Plan transition",
            text: "Discuss placement and transition arrangements.",
          },
        ],
        cta: { label: "Ask About Foster Home Availability", href: "#contact" },
      },
    ],
    faqTitle: "Foster Home Services FAQs",
    faqs: [
      {
        question: "What is a foster home for someone with developmental disabilities?",
        answer:
          "In Florida, certain licensed foster homes provide residential support for individuals with developmental disabilities. These settings offer a home-like environment and assistance appropriate to residents’ needs.",
      },
      {
        question: "Are developmental disability foster homes the same as child foster care?",
        answer:
          "Not necessarily. Florida’s APD residential system uses the term foster home for certain licensed disability residential settings. Families should confirm the specific program and population served.",
      },
      {
        question:
          "What is the difference between a foster home and a group home for developmental disabilities?",
        answer:
          "Both terms may describe licensed residential settings within Florida’s developmental disability service system. Differences can depend on the particular facility, license, capacity, and services provided.",
      },
      {
        question: "Do developmental disability foster homes provide 24-hour support?",
        answer:
          "Support arrangements depend on the specific facility and residents’ needs. Harmony Roosters describes its Foster Home service as providing 24/7 family-style living with personalized support; families should confirm staffing and the types of assistance available.",
      },
      {
        question: "Does Florida’s iBudget waiver cover foster home services?",
        answer:
          "Florida’s iBudget waiver includes Residential Habilitation and certain residential nursing services. Coverage applies to authorized services, and families should separately confirm how room and board costs are handled.",
      },
      {
        question:
          "Can residents of a developmental disability foster home participate in community activities?",
        answer:
          "Residential support can include assistance with social and adaptive skills and community participation, depending on the individual’s goals and support plan.",
      },
      {
        question:
          "How can I find out whether a foster home has openings in Riverview or Brandon, FL?",
        answer:
          "Contact Harmony Roosters to ask about current residential capacity, eligibility, the placement process, and whether the setting can meet the individual’s support needs.",
      },
    ],
    closing: {
      title: "Learn More About Foster Home Living in Riverview and Brandon",
      text: "A supportive, consistent home with individualized assistance. Ask us about current openings and whether our home is the right fit.",
      cta: "Inquire About Foster Home Placement",
    },
    related: ["nursing-care", "personal-supports", "respite-care"],
  },
];

export function getService(slug: unknown): ServicePageContent | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export function servicePath(slug: ServiceSlug): string {
  return `/services/${slug}`;
}
