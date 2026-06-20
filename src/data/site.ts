import type { NavLinkItem, Stat, Testimonial } from "@/types";

export const SITE = {
  name: "NayePankh Foundation",
  tagline: "Badalte Bharat ki Nayi Tasveer",
  shortMission:
    "A UP Govt., 80G & 12A registered NGO uplifting underprivileged communities — led by India's youth, since 2020.",
  email: "contact@nayepankh.com",
  phone: "+91 8318500748",
  founder: "Prashant Shukla",
  founderRole: "Founder & President",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/nayepankhfoundation" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/nayepankh" },
    { label: "YouTube", href: "https://www.youtube.com/@nayepankhfoundation" },
    { label: "Facebook", href: "https://www.facebook.com/nayepankhfoundation" },
  ],
} as const;

export const NAV_LINKS: ReadonlyArray<NavLinkItem> = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Initiatives", to: "/initiatives" },
  { label: "Get Involved", to: "/get-involved" },
  { label: "Donate", to: "/donate" },
  { label: "Contact", to: "/contact" },
];

export const IMPACT_STATS: ReadonlyArray<Stat> = [
  { value: 200000, suffix: "+", label: "Lives touched" },
  { value: 50, suffix: "+", label: "Drives every year" },
  { value: 12, label: "Cities reached" },
  { value: 500, suffix: "+", label: "Active volunteers" },
];

export const TESTIMONIALS: ReadonlyArray<Testimonial> = [
  {
    quote:
      "If we all do something, then together there is no problem that we cannot solve.",
    author: "Prashant Shukla",
    role: "Founder & President",
  },
  {
    quote:
      "What began as a handful of high-schoolers in 2020 is now a movement of hundreds of young people across India.",
    author: "Volunteer Team",
    role: "NayePankh Family",
  },
  {
    quote:
      "Service to mankind is the service to god. Let's revolutionise the society — together.",
    author: "Our Belief",
    role: "Core Value",
  },
];
