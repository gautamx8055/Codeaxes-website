import { ORIGIN, codeaxesPath, kx } from "../lib/paths";
import { site as codeaxesSite } from "../../data/site";

export const site = {
  name: "Kuroaxe",
  legalName: "Kuroaxe",
  tagline: "Make your brand impossible to ignore.",
  url: ORIGIN,
  locale: "en",
  email: codeaxesSite.email,
  phone: codeaxesSite.phone,
  phoneHref: `tel:${codeaxesSite.phone.replace(/[^\d+]/g, "")}`,
  address: codeaxesSite.address,
  hours: codeaxesSite.hours,
  codeaxes: {
    name: "Codeaxes",
    url: codeaxesPath("/"),
    note: "Technology and product development by Codeaxes.",
  },
  socials: [
    { label: "Instagram", href: "https://instagram.com/kuroaxe" },
    { label: "LinkedIn", href: "https://linkedin.com/company/kuroaxe" },
    { label: "Vimeo", href: "https://vimeo.com/kuroaxe" },
  ],
  defaultDescription:
    "Kuroaxe is a premium creative growth partner. Strategy, craft, and performance for ambitious brands that refuse to be ordinary.",
} as const;

export const nav = [
  { label: "Work", href: kx("/#work") },
  { label: "Services", href: kx("/services") },
  { label: "About", href: kx("/about") },
  { label: "Contact", href: kx("/contact") },
] as const;
