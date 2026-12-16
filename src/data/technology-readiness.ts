import { technologyCatalogue } from './catalogue';

const specialist = new Set(['internet-of-things-industrial-connectivity', 'embedded-systems-firmware-engineering', 'robotics-drones-autonomous-systems', 'digital-twins-simulation-spatial-computing', 'automotive-mobility-engineering', 'semiconductor-electronics-engineering']);
const emerging = new Set(['blockchain-distributed-ledger-technologies', 'quantum-advanced-computing']);

export const technologyReadiness = [
  { id: 'core-technologies', title: 'Core software and platform technologies', description: 'The software, data, AI, cloud, design, and quality tools used when planning digital products. The final stack, scope, and team are agreed for each engagement.', categories: technologyCatalogue.filter(category => !specialist.has(category.id) && !emerging.has(category.id)) },
  { id: 'specialist-engineering', title: 'Specialist engineering capabilities', description: 'Physical systems, hardware-connected software, simulation, and domain engineering need a separate feasibility, specialist skills, equipment, and assurance review before delivery is committed.', categories: technologyCatalogue.filter(category => specialist.has(category.id)) },
  { id: 'research-development', title: 'Emerging technology and R&D', description: 'Topics for research, prototypes, and feasibility studies. Inclusion here does not establish production experience, a staffed delivery capability, or a vendor partnership.', categories: technologyCatalogue.filter(category => emerging.has(category.id)) },
];
