import anthropicLogo from '../assets/technology-logos/simple-anthropic.svg?url&no-inline';
import googleLogo from '../assets/technology-logos/devicon-google.svg?url&no-inline';
import metaLogo from '../assets/technology-logos/simple-meta.svg?url&no-inline';
import nvidiaLogo from '../assets/technology-logos/simple-nvidia.svg?url&no-inline';
import openaiLogo from '../assets/logos/OpenAI-44.webp?url&no-inline';
import openaiLogo2x from '../assets/logos/OpenAI-88.webp?url&no-inline';
import perplexityLogo from '../assets/technology-logos/simple-perplexity.svg?url&no-inline';

export const affiliations = [
  { name: 'Anthropic', logo: anthropicLogo },
  { name: 'Google', logo: googleLogo },
  { name: 'Meta', logo: metaLogo },
  { name: 'NVIDIA', logo: nvidiaLogo },
  { name: 'OpenAI', logo: openaiLogo, srcset: `${openaiLogo} 1x, ${openaiLogo2x} 2x` },
  { name: 'Perplexity AI', logo: perplexityLogo },
];
