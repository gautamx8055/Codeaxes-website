export type Plate = {
  id: string;
  folio: string;
  client: string;
  sector: string;
  title: string;
  goal: string;
  narrative: string;
  channels: string[];
  outcome: string;
  metric: string;
  metricLabel: string;
  services: string[];
  still: "lumen" | "northline" | "vespera" | "halcyon";
};

export const plates: Plate[] = [
  {
    id: "maison-lumen",
    folio: "Plate 01",
    client: "Fragrance concept",
    sector: "Fragrance",
    title: "A scent house, made inevitable",
    goal: "Move a heritage perfume house from quiet prestige to cultural conversation without cheapening the object.",
    narrative:
      "A fragrance concept combining brand film, editorial social, and a possible retail AR chapter. The direction treats the bottle as an object of light and explores how the visual language could extend across channels.",
    channels: ["Brand film", "Editorial social", "Retail AR"],
    outcome: "A project would define waitlist quality, brand search, and qualified retail enquiries before launch.",
    metric: "Brand demand",
    metricLabel: "Measurement to define",
    services: ["video-production", "smm", "ar-vr"],
    still: "lumen",
  },
  {
    id: "northline",
    folio: "Plate 02",
    client: "Private travel concept",
    sector: "Private travel",
    title: "Demand, without the noise",
    goal: "Fill a limited calendar of expedition residencies with the right guests, not more traffic.",
    narrative:
      "A private-travel concept exploring search, professional networks, and an editorial landing experience. The proposed journey focuses on understanding guest requirements and qualifying enquiries for a limited calendar.",
    channels: ["Search", "LinkedIn", "Landing atelier"],
    outcome: "A project would measure qualified enquiries and the cost of a useful conversation, rather than traffic alone.",
    metric: "Enquiry quality",
    metricLabel: "Measurement to define",
    services: ["seo", "performance-marketing", "graphics"],
    still: "northline",
  },
  {
    id: "vespera",
    folio: "Plate 03",
    client: "Jewellery concept",
    sector: "Fine jewellery",
    title: "Try the light on",
    goal: "Let remote collectors experience stones with the intimacy of a salon appointment.",
    narrative:
      "A jewellery concept exploring AR try-on, product film, and a guided appointment journey. The design connects remote product exploration to a specialist consultation, with accessibility and realistic rendering assessed before implementation.",
    channels: ["AR try-on", "Product film", "CRM journeys"],
    outcome: "A project would compare appointment requests, completed consultations, and the usefulness of the try-on experience.",
    metric: "Appointments",
    metricLabel: "Measurement to define",
    services: ["ar-vr", "video-production", "performance-marketing"],
    still: "vespera",
  },
  {
    id: "halcyon",
    folio: "Plate 04",
    client: "Automotive concept",
    sector: "Automotive",
    title: "A marque, not a model year",
    goal: "Rebuild brand desire ahead of a limited coachbuilt series, without looking like a launch campaign.",
    narrative:
      "An automotive concept exploring a connected identity, print system, and editorial brand film for a limited vehicle series. The direction focuses on the marque and the commissioning journey, rather than a model-year sales campaign.",
    channels: ["Identity", "Print", "Brand film"],
    outcome: "A project would agree enquiry qualification, viewing requests, and audience feedback as measurement criteria.",
    metric: "Brand interest",
    metricLabel: "Measurement to define",
    services: ["graphics", "video-production", "smm"],
    still: "halcyon",
  },
];

export function platesForService(slug: string) {
  return plates.filter((plate) => plate.services.includes(slug));
}
