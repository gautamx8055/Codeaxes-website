import type { Client } from '../types';
import approvals from './publication-approvals.json';

const suppliedClients: Client[] = [
  { name: 'DLF', sector: 'Real estate' },
  { name: 'Disney', sector: 'Media and entertainment' },
  { name: 'MINI', sector: 'Automotive' },
  { name: 'Prime Video', sector: 'Media and entertainment' },
  { name: 'Skullcandy', sector: 'Consumer electronics' },
  { name: 'Spotify', sector: 'Audio streaming' },
  { name: 'Swiggy', sector: 'Commerce and delivery' },
  { name: 'Tata Motors', sector: 'Automotive' },
  { name: 'WD', sector: 'Data storage' },
  { name: 'Zepto', sector: 'Commerce and delivery' },
];

export const clients = suppliedClients.filter(client => (approvals.approvedClientNames as string[]).includes(client.name));
