import catalogue from './client-catalogue.json';

// The client's names, ordering, solution lists and technology subgroups live in
// one data file so the navigation, pages and assistant cannot drift apart.
export const industryCatalogue = catalogue.industries;
export const engineeringPractices = catalogue.practices;
const practiceServices = ['enterprise-product-development', 'digital-twins-simulation', 'agentic-ai-ai-automation', 'industrial-iot-industry-4-0', 'industrial-automation-robotics', 'digital-transformation', 'cloud-engineering', 'quality-engineering', 'cybersecurity-digital-trust', 'ui-ux-design'];
export const engineeringPracticeLinks = engineeringPractices.map((label, index) => ({ label, href: `/services/${practiceServices[index]}` }));
export const technologyCatalogue = catalogue.technologyCategories;
export const catalogueServiceGroups = catalogue.serviceGroups;

export const catalogueCounts = {
  groups: catalogueServiceGroups.length,
  services: catalogueServiceGroups.reduce((total, group) => total + group.services.length, 0),
  industries: industryCatalogue.length,
  technologyCategories: technologyCatalogue.length,
};
