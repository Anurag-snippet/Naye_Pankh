import type { CategoryFilter, Initiative } from "@/types";
import education from "@/assets/initiative-education.jpg";
import food from "@/assets/initiative-food.jpg";
import women from "@/assets/initiative-women.jpg";
import animals from "@/assets/initiative-animals.jpg";
import clothing from "@/assets/initiative-clothing.jpg";
import relief from "@/assets/initiative-relief.jpg";

export const CATEGORY_FILTERS: ReadonlyArray<CategoryFilter> = [
  { id: "all", label: "All" },
  { id: "education", label: "Education" },
  { id: "food", label: "Food & Hunger" },
  { id: "women", label: "Women" },
  { id: "clothing", label: "Clothing" },
  { id: "animals", label: "Strays" },
  { id: "relief", label: "Disaster Relief" },
];

export const INITIATIVES: ReadonlyArray<Initiative> = [
  {
    id: "edu-01",
    slug: "shiksha-for-all",
    title: "Shiksha for All",
    category: "education",
    summary:
      "Books, uniforms and after-school mentorship for children in under-resourced communities.",
    description:
      "We sponsor school supplies, uniforms and mentorship sessions so that every child — regardless of background — can stay in school and dream bigger.",
    image: education,
    impact: [
      { label: "Children supported", value: "8,400+" },
      { label: "Schools partnered", value: "26" },
    ],
  },
  {
    id: "food-01",
    slug: "ann-daan",
    title: "Ann Daan",
    category: "food",
    summary:
      "Hot meals distributed daily on the streets of Kanpur, Ghaziabad and beyond.",
    description:
      "From the early days of the pandemic until now, our volunteers cook and serve fresh meals to those who need them most — preserving dignity at every plate.",
    image: food,
    impact: [
      { label: "Meals served", value: "1.2L+" },
      { label: "Cities active", value: "12" },
    ],
  },
  {
    id: "women-01",
    slug: "pankh-for-her",
    title: "Pankh for Her",
    category: "women",
    summary:
      "Menstrual hygiene awareness, free sanitary napkin distribution and women's wellness camps.",
    description:
      "We hold awareness campaigns in schools and slums, distribute sanitary napkins free of cost, and connect women with healthcare workers who can answer their questions safely.",
    image: women,
    impact: [
      { label: "Women reached", value: "32,000+" },
      { label: "Workshops held", value: "180" },
    ],
  },
  {
    id: "cloth-01",
    slug: "vastra-daan",
    title: "Vastra Daan",
    category: "clothing",
    summary:
      "Clothing and warm blankets collected from donors and routed to families in need.",
    description:
      "Our seasonal drives gather gently-used clothes and blankets, sort them by need, and deliver them to families across slums and shelter homes.",
    image: clothing,
    impact: [
      { label: "Garments distributed", value: "60,000+" },
    ],
  },
  {
    id: "animal-01",
    slug: "soul-of-the-street",
    title: "Soul of the Street",
    category: "animals",
    summary:
      "Daily feeding rounds and basic medical care for stray dogs and cattle.",
    description:
      "A small group of volunteers walks designated routes every dawn to feed strays and flag any animal that needs medical attention to partner vets.",
    image: animals,
    impact: [
      { label: "Daily feeding routes", value: "14" },
    ],
  },
  {
    id: "relief-01",
    slug: "rapid-relief",
    title: "Rapid Relief",
    category: "relief",
    summary:
      "On-ground response during floods, heatwaves and other emergencies.",
    description:
      "When disaster strikes, our network mobilises within 24 hours with food packets, drinking water, medicines and temporary shelter materials.",
    image: relief,
    impact: [
      { label: "Crisis responses", value: "11" },
    ],
  },
];
