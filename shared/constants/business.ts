export const BUSINESS_SITE_URL = "https://www.harmonyroosters.com";
export const BUSINESS_EMAIL = "harmonyrooster@gmail.com";

const phoneNumber = "+18135266026";
export const CONTACT_PHONE = {
  label: "(813) 526-6026",
  number: phoneNumber,
  href: `tel:${phoneNumber}`,
} as const;

export const SERVICE_AREAS = [
  "Riverview",
  "Brandon",
  "Apollo Beach",
  "Wimauma",
  "Sun City Center",
  "Ruskin",
  "Valrico",
] as const;
