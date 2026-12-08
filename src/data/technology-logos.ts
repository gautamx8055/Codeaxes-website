import logoMap from './technology-logo-map.json';
import openaiLogo from '../assets/logos/OpenAI-88.webp?url&no-inline';

const assets = import.meta.glob<string>('../assets/technology-logos/*.{svg,webp}', {
  eager: true,
  query: '?url&no-inline',
  import: 'default',
});
const entries: Record<string, string> = logoMap;

export function getTechnologyLogo(name: string): string | undefined {
  const key = name.toLowerCase().replace(/\+\+/g, 'plusplus').replace(/#/g, 'sharp').normalize('NFD').replace(/[^a-z0-9]/g, '');
  const file = entries[key];
  if (!file) return undefined;
  return file === 'OpenAI.webp' ? openaiLogo : assets[`../assets/technology-logos/${file}`];
}
