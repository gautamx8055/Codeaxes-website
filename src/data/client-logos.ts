import dlfLogo from '../assets/logos/DLF.svg?url&no-inline';
import approvals from './publication-approvals.json';
import disneyLogo from '../assets/logos/Disnep.webp?url&no-inline';
import miniLogo from '../assets/logos/MINI.webp?url&no-inline';
import primeVideosLogo from '../assets/logos/PrimeVideos.webp?url&no-inline';
import skullCandyLogo from '../assets/logos/SkullCandy.webp?url&no-inline';
import spotifyLogo from '../assets/logos/Spotify.webp?url&no-inline';
import swiggyLogo from '../assets/logos/Swiggy.webp?url&no-inline';
import tataLogo from '../assets/logos/TATA.webp?url&no-inline';
import wdLogo from '../assets/logos/WD.webp?url&no-inline';
import zeptoLogo from '../assets/logos/Zepto.webp?url&no-inline';

const suppliedClientLogos = [
  { name: 'DLF', logo: dlfLogo },
  { name: 'Disney', logo: disneyLogo },
  { name: 'MINI', logo: miniLogo },
  { name: 'Prime Video', logo: primeVideosLogo },
  { name: 'Skullcandy', logo: skullCandyLogo },
  { name: 'Spotify', logo: spotifyLogo },
  { name: 'Swiggy', logo: swiggyLogo },
  { name: 'Tata Motors', logo: tataLogo },
  { name: 'WD', logo: wdLogo },
  { name: 'Zepto', logo: zeptoLogo },
];

// Publish the client names confirmed by the website owner; affiliation logos are separate.
export const clientLogos = suppliedClientLogos.filter(client => (approvals.approvedClientNames as string[]).includes(client.name));
