import { TeamMember, Project, ComparisonData, Client, CoreValue, ProjectCategory } from './types';
import { PROJECTS as ALL_PROJECTS, getProjectImage, getProjectGallery } from './projectsData';

const gall1 = '/Photos/gall-1.jpg';
const ThreeD1 = '/Photos/3d-1.jpg';
const ThreeD2 = '/Photos/3d-2.jpg';
const ThreeD3 = '/Photos/3d-3.jpg';
const Real1 = '/Photos/real-1.jpg';
const Real2 = '/Photos/real-2.jpg';
const Real3 = '/Photos/real-3.jpg';

export const TEAM_MEMBERS: TeamMember[] = [
  { name: "Ar. Rupesh Patni", role: "Principal Architect", image: "https://picsum.photos/id/1005/300/400" },
  { name: "Ms. Anushka Sharma", role: "Interior Designer", image: "https://picsum.photos/id/342/300/400" },
  { name: "Er. Mukesh Ambani", role: "Structural Engineer", image: "https://picsum.photos/id/1012/300/400" },
  { name: "Ms. Sara Ali Khan", role: "Landscape Architect", image: "https://picsum.photos/id/338/300/400" },
  { name: "Ms. Muskaan Patni", role: "Junior Architect", image: "https://picsum.photos/id/64/300/400" },
  { name: "Mr. SRK", role: "Project Manager", image: "https://picsum.photos/id/1025/300/400" },
];

export const COMPARISONS: ComparisonData[] = [
  { 
    id: 1, 
    beforeImage: ThreeD1, 
    afterImage: Real1, 
    label: "The Roman Park, Bhilai" 
  },
  { 
    id: 2, 
    beforeImage: ThreeD2, 
    afterImage: Real2, 
    label: "Olives n' Figs" 
  },
  { 
    id: 3, 
    beforeImage: ThreeD3, 
    afterImage: Real3, 
    label: "The Table, Roman Park" 
  },
  // { 
  //   id: 4, 
  //   beforeImage: ThreeD2, 
  //   afterImage: Real4, 
  //   label: "Hotel Seaside View" 
  // },
];

export const CLIENTS: Client[] = [
  { 
    name: "Dr. Sharma", 
    quote: "The patient flow optimization reduced waiting times by 40%. A masterclass in functional healthcare design.", 
    projectName: "AM Hospital", 
    role: "Director, Medical Services",
    projectSlug: "am-hospital" 
  },
  { 
    name: "Mr. Rakesh Gupta", 
    quote: "They didn't just design a hotel; they crafted an experience. Occupancy rates hit 85% within the first quarter.", 
    projectName: "Hotel Roman Park", 
    role: "Managing Director",
    projectSlug: "hotel-roman-park" 
  },
  { 
    name: "Mrs. Iyer", 
    quote: "Our home feels larger than it is. The natural light integration has completely transformed how we live.", 
    projectName: "Bunglow One", 
    role: "Homeowner",
    projectSlug: "bunglow-one" 
  },
  { 
    name: "Mr. Amit Verma", 
    quote: "Efficient, elegant, and executed on time. The commercial complex is now a landmark in Bhilai.", 
    projectName: "Commercial Complex", 
    role: "Developer",
    projectSlug: "commercial-complex" 
  },
  { 
    name: "The Management", 
    quote: "A seamless blend of luxury and operational efficiency. The feedback from our guests has been phenomenal.", 
    projectName: "Hotel Amit", 
    role: "Board of Directors",
    projectSlug: "hotel-amit" 
  },
  { 
    name: "City Planners", 
    quote: "A visionary project that has redefined the skyline. Shrishti Architects understands urban context like no other.", 
    projectName: "Skyline Tower", 
    role: "Urban Development Authority",
    projectSlug: "skyline-tower" 
  }
];

export const VAASTU_TEXT = `Our design philosophy centers on maximizing the performance of your commercial space. We integrate the proven principles of Vaastu Shastra not as a spiritual overlay, but as a scientific framework for optimizing environmental factors.

This disciplined approach ensures that every project harnesses:

• Positive Energy Flow: Strategic planning of entrances, circulation, and key operational areas.
• Light and Air Efficiency: Maximizing natural light and ventilation, leading to reduced operational costs.
• Enhanced Customer Experience: Aligning spatial elements to evoke a sense of calm, quality, and focus.`;

export const CORE_VALUES: CoreValue[] = [
  { title: "Integrity", description: "We build with honesty and transparency, ensuring every structure stands on a foundation of trust." },
  { title: "Innovation", description: "Pushing boundaries to create spaces that are not just functional, but future-ready." },
  { title: "Sustainability", description: "Designing for the planet as much as for the people, with eco-conscious materials and methods." },
  { title: "Client-Centricity", description: "Your vision is our blueprint. We listen, adapt, and deliver beyond expectations." },
];

export { getProjectImage, getProjectGallery };
export const PROJECTS = ALL_PROJECTS;

  