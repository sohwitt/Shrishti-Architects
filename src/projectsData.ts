import { Project } from './types';

// Load all project images (Vite/Astro build-time)
// Use relative path for safety and match all extensions
// Pointing to ../public/Projects to scan the public folder
const projectImages = import.meta.glob('../public/Projects/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true });

// Debug: Log loaded images to help troubleshoot
console.log('Total project images found:', Object.keys(projectImages).length);
if (Object.keys(projectImages).length === 0) {
  console.warn('No project images found! Check the glob pattern in projectsData.ts');
}

const resolveImage = (key: string) => {
  // Key comes in like "../public/Projects/C01/main.jpg"
  // We want to return "/Projects/C01/main.jpg"
  
  // Replace the "../public" prefix with nothing (or just ensure it starts with /)
  // key: ../public/Projects/... -> /Projects/...
  
  return key.replace('../public', '');
};

// Get single cover image (prefers "main")
export const getProjectImage = (code: string): string => {
  const normalizedCode = code.toLowerCase();
  
  // Find key that contains the project code in its path
  const findImageKey = (mustContainMain: boolean) => {
    return Object.keys(projectImages).find(path => {
      // Normalize path to forward slashes and lowercase for comparison
      const normalizedPath = path.replace(/\\/g, '/').toLowerCase();
      
      // Check if path contains the project folder (e.g., /projects/c01/)
      const hasProjectDir = normalizedPath.includes(`/projects/${normalizedCode}/`);
      
      if (!hasProjectDir) return false;
      
      if (mustContainMain) {
        return normalizedPath.includes('main');
      }
      return true;
    });
  };


  

  // 1. Look for 'main' image
  const mainImageKey = findImageKey(true);
  if (mainImageKey) return resolveImage(mainImageKey);

  // 2. Fallback: look for any image in the folder
  const anyImageKey = findImageKey(false);
  if (anyImageKey) return resolveImage(anyImageKey);
  
  console.warn(`No image found for project ${code}`);
  return ''; 
};

// Helper to get all images for a project
export const getProjectGallery = (code: string): string[] => {
  const normalizedCode = code.toLowerCase();
  
  return Object.keys(projectImages)
    .filter(path => {
      const normalizedPath = path.replace(/\\/g, '/').toLowerCase();
      return normalizedPath.includes(`/projects/${normalizedCode}/`);
    })
    .map(resolveImage)
    .filter(Boolean); // Remove empty strings
};
console.log("Total project images found:", Object.keys(projectImages).length);
console.log(getProjectImage("C01"));
console.log(getProjectGallery("C01"));
export const PROJECTS: Project[] = [
  // Commercial
  {
    id: 'C01',
    title: 'Anmol Jewellers',
    location: 'Bhilai (C.G)',
    status: 'Completed',
    category: 'Commercial',
    tags: ['Jewellery Store',  '3D', 'Interior'],
    image: getProjectImage('C01'),
    slug: 'anmol-jewellers',
    gallery: getProjectGallery('C01')
  },
  {
    id: 'C02',
    title: 'Arihant Jewellers',
    location: 'Bhilai (C.G)',
    status: 'Completed',
    category: 'Commercial',
    tags: ['Jewellery Store',  '3D', 'Interior'],
    image: getProjectImage('C02'),
    slug: 'arihant-jewellers',
    gallery: getProjectGallery('C02')
  },
  {
    id: 'C03',
    title: 'Bothra Jewellers',
    location: 'Bhilai (C.G)',
    status: 'Completed',
    category: 'Commercial',
    tags: ['Jewellery Store',  '3D', 'Interior'],
    image: getProjectImage('C03'),
    slug: 'bothra-jewellers',
    gallery: getProjectGallery('C03')
  },
  {
    id: 'C04',
    title: 'Naveen Jewellers',
    location: 'Supela, Bhilai (C.G)',
    status: 'Completed',
    category: 'Commercial',
    tags: ['Jewellery Store', '3D', 'Interior'],
    image: getProjectImage('C04'),
    slug: 'naveen-jewellers',
    gallery: getProjectGallery('C04')
  },
  {
    id: 'C05',
    title: 'Paras Jewellers',
    location: 'Durg (C.G)',
    status: 'Completed',
    category: 'Commercial',
    tags: ['Jewellery Store',  '3D', 'Interior'],
    image: getProjectImage('C05'),
    slug: 'paras-jewellers',
    gallery: getProjectGallery('C05')
  },
  {
    id: 'C06',
    title: 'Prakash Jewellers',
    location: 'Supela, Bhilai (C.G)',
    status: 'Completed',
    category: 'Commercial',
    tags: ['Jewellery Store',  '3D', 'Interior'],
    image: getProjectImage('C06'),
    slug: 'prakash-jewellers',
    gallery: getProjectGallery('C06')
  },
  {
    id: 'C07',
    title: 'Samba Jewellers',
    location: 'Bhilai (C.G)',
    status: 'Completed',
    category: 'Commercial',
    tags: ['Jewellery Store', '3D', 'Interior'],
    image: getProjectImage('C07'),
    slug: 'samba-jewellers',
    gallery: getProjectGallery('C07')
  },
  {
    id: 'C08',
    title: 'Vardhman Jewellers',
    location: 'Korba (C.G)',
    status: 'Completed',
    category: 'Commercial',
    tags: ['Jewellery Store',  '3D', 'Interior'],
    image: getProjectImage('C08'),
    slug: 'vardhman-jewellers',
    gallery: getProjectGallery('C08')
  },
  
  // Hotel & Hospitality
  {
    id: 'H01',
    title: 'AM Hospital',
    location: 'Bhilai (C.G)',
    status: 'Completed',
    category: 'Hotel & Hospitality',
    tags: ['Hospital', '3D', 'Interior'],
    image: getProjectImage('H01'),
    slug: 'am-hospital',
    gallery: getProjectGallery('H01')
  },
  {
    id: 'H02',
    title: 'Hotel Amit',
    location: 'Bhilai (C.G)',
    status: 'Completed',
    category: 'Hotel & Hospitality',
    tags: [ '3D', 'Interior', 'Hotel'],
    image: getProjectImage('H02'),
    slug: 'hotel-amit',
    gallery: getProjectGallery('H02')
  },
  {
    id: 'H03',
    title: 'Hotel Madhuban',
    location: 'Bhilai (C.G)',
    status: 'Completed',
    category: 'Hotel & Hospitality',
    tags: [ '3D', 'Interior', 'Hotel'],
    image: getProjectImage('H03'),
    slug: 'hotel-madhuban',
    gallery: getProjectGallery('H03')
  },
  {
    id: 'H04',
    title: 'Hotel Roman Park',
    location: 'Durg (C.G)',
    status: 'Completed',
    category: 'Hotel & Hospitality',
    tags: [ '3D', 'Interior', 'Hotel'],
    image: getProjectImage('H04'),
    slug: 'hotel-roman-park',
    gallery: getProjectGallery('H04')
  },
  {
    id: 'H05',
    title: 'Hotel Sashi Silver Line',
    location: 'Bhilai (C.G)',
    status: 'Completed',
    category: 'Hotel & Hospitality',
    tags: [ '3D', 'Interior', 'Hotel'],
    image: getProjectImage('H05'),
    slug: 'hotel-sashi-silver-line',
    gallery: getProjectGallery('H05')
  },
  {
    id: 'H06',
    title: 'Hotel ZP Grand',
    location: 'Bhilai (C.G)',
    status: 'Completed',
    category: 'Hotel & Hospitality',
    tags: [ '3D', 'Interior', 'Hotel'],
    image: getProjectImage('H06'),
    slug: 'hotel-zp-grand',
    gallery: getProjectGallery('H06')
  },
  {
    id: 'H07',
    title: 'Kamoda Vihar Resort',
    location: 'Ambikapur (C.G)',
    status: 'Completed',
    category: 'Hotel & Hospitality',
    tags: [ '3D', 'Interior', 'Resort'],
    image: getProjectImage('H07'),
    slug: 'kamoda-vihar-resort',
    gallery: getProjectGallery('H07')
  },
  {
    id: 'H08',
    title: 'Ranchi Roof-Top Restaurent',
    location: 'Bhilai (C.G)',
    status: 'Completed',
    category: 'Hotel & Hospitality',
    tags: [ '3D', 'Interior', 'Restaurent'],
    image: getProjectImage('H08'),
    slug: 'ranchi-roof-top-restaurent',
    gallery: getProjectGallery('H08')
  },

  // Residential
  {
    id: 'R01',
    title: 'Apt One',
    location: 'Bhilai (C.G)',
    status: 'Completed',
    category: 'Residential',
    tags: ['Residential', '3D', 'Interior', 'Apartment'],
    image: getProjectImage('R01'),
    slug: 'apt-one',
    gallery: getProjectGallery('R01')
  },
  {
    id: 'R02',
    title: 'Apt Two',
    location: 'Bhilai (C.G)',
    status: 'Completed',
    category: 'Residential',
    tags: ['Residential', '3D', 'Interior', 'Apartment'],
    image: getProjectImage('R02'),
    slug: 'apt-two',
    gallery: getProjectGallery('R02')
  },
  {
    id: 'R03',
    title: 'Bunglow One',
    location: 'Bhilai (C.G)',
    status: 'Completed',
    category: 'Residential',
    tags: ['Residential', '3D', 'Interior', 'Bunglow'],
    image: getProjectImage('R03'),
    slug: 'bunglow-one',
    gallery: getProjectGallery('R03')
  },
  {
    id: 'R04',
    title: 'Bunglow Two',
    location: 'Durg (C.G)',
    status: 'Completed',
    category: 'Residential',
    tags: ['Residential', '3D', 'Interior', 'Bunglow'],
    image: getProjectImage('R04'),
    slug: 'bunglow-two',
    gallery: getProjectGallery('R04')
  },
  {
    id: 'R05',
    title: 'Bunglow Three',
    location: 'Bhilai (C.G)',
    status: 'Completed',
    category: 'Residential',
    tags: ['Residential', '3D', 'Interior', 'Bunglow'],
    image: getProjectImage('R05'),
    slug: 'bunglow-three',
    gallery: getProjectGallery('R05')
  },
  {
    id: 'R06',
    title: 'Bunglow Four',
    location: 'Bhilai (C.G)',
    status: 'Completed',
    category: 'Residential',
    tags: ['Residential', '3D', 'Interior', 'Bunglow'],
    image: getProjectImage('R06'),
    slug: 'bunglow-four',
    gallery: getProjectGallery('R06')
  },
  {
    id: 'R07', // Assumed ID for the second "Bunglow Five" (user listed R03 twice)
    title: 'Bunglow Five',
    location: 'Durg (C.G)',
    status: 'Completed',
    category: 'Residential',
    tags: ['Residential', '3D', 'Interior', 'Bunglow'],
    image: getProjectImage('R07'),
    slug: 'bunglow-five',
    gallery: getProjectGallery('R07')
  }
];

