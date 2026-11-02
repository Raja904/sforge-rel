/**
 * Site Configuration
 * ==================
 */

export const CONTACT_EMAIL = "hello@tryachal.com";

export const LINKEDIN_URL = "";
// Leave empty to hide the LinkedIn link, or paste your company LinkedIn URL.

export const SITE_URL = "https://tryachal.com";

export const SITE_CONFIG = {
  name: "Achal AI",
  tagline: "AI Agent Reliability",
  title: "Achal AI | AI Agent Reliability",
  description:
    "Achal AI helps engineering teams diagnose production AI agent failures faster — connecting evidence across traces, logs, and tool calls to pinpoint root causes and prevent recurring issues.",
  url: SITE_URL,
  contactEmail: CONTACT_EMAIL,
  linkedinUrl: LINKEDIN_URL,
} as const;
