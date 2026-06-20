/**
 * Shared TypeScript interfaces for the NayePankh Foundation site.
 * All app-level data shapes live here so components stay strongly typed.
 */

export type InitiativeCategory =
  | "education"
  | "food"
  | "women"
  | "animals"
  | "clothing"
  | "relief";

export interface Initiative {
  id: string;
  title: string;
  slug: string;
  category: InitiativeCategory;
  summary: string;
  description: string;
  image: string;
  impact?: ReadonlyArray<{ label: string; value: string }>;
}

export interface NavLinkItem {
  label: string;
  to:
    | "/"
    | "/about"
    | "/initiatives"
    | "/get-involved"
    | "/donate"
    | "/contact";
}

export interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export interface CategoryFilter {
  id: InitiativeCategory | "all";
  label: string;
}
