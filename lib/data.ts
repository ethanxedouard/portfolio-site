export const PERSON = {
  name: "Ethan Edouard",
  nameShort: "Ethan",
  role: "CS @ Howard University",
  company: "Howard University",
  location: "Washington, D.C.",
  bio: [
    "I study computer science at Howard University and research distributed systems. I co-founded The Lookbook and founded It Starts With Us.",
  ],
  links: {
    github:   "https://github.com/ethanxedouard",
    linkedin: "https://www.linkedin.com/in/ethanedouard",
    email:    "edouardethan@gmail.com",
    resume:   "/resume.pdf",
  },
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  description: string;
  image?: string;   // real logo — place file in /public/logos/
  logo?: string;    // fallback text if no image
  logoBg?: string;  // fallback bg color if no image
};

export const EXPERIENCE: Experience[] = [
  {
    role: "Research Assistant",
    company: "Kastner Research Group — UC San Diego",
    period: "June 2026 – Present",
    description:
      "As a Matthew Henson Fellow, I turned discarded smartphones into compute clusters using Docker and Kubernetes.",
    image: "/logos/ucsd-crest.png",  
    logoBg: "#383632",
    logo: "UC",
  },
  {
    role: "Co-Founder & Co-Developer",
    company: "The Lookbook",
    period: "July 2025 – Present",
    description:
      "I helped build a React Native wardrobe app with Supabase authentication for 300+ active users.",
    image: "/logos/lookbook_logo.png",  
    logoBg: "#383632",
    logo: "Lookbook",
  },
  {
    role: "Founder & Executive Director",
    company: "It Starts With Us",
    period: "August 2025 – Present",
    description:
      "I built a portal that connects students with local nonprofits and tracks volunteer hours.",
    image: "/logos/iswu_logo.png",  
    logoBg: "#383632",
    logo: "ISWU",
  },
  {
    role: "Resident Assistant",
    company: "Howard University",
    period: "July 2026 – Present",
    description:
      "I organize events and help 102 residents at Towers Plaza East resolve conflicts.",
    image: "/logos/howard-crest.png",  
    logoBg: "#383632",
    logo: "UC",
  },
];

export type Award = {
  title: string;
  org: string;
  description: string;
  year: string;
  type: "Fellowship" | "Award" | "Honor" | "Scholarship" | "Professional Development" | "Hackathon";
};

export const AWARDS: Award[] = [
  {
    title: "PlayStation Career Pathways Scholarship",
    org: "Sony Interactive Entertainment (PlayStation)",
    description:
      "I explored software engineering and infrastructure for large-scale gaming systems.",
    year: "2026 – Present",
    type: "Scholarship",
  },
  {
    title: "Google Career Launchpad Program",
    org: "Google",
    description:
      "I earned Google credentials through hands-on labs in generative AI and cloud computing.",
    year: "2026 – Present",
    type: "Professional Development",
  },
  {
    title: "HU Boeing Academy",
    org: "Boeing / Howard University",
    description:
      "I joined Boeing’s professional development program at Howard University.",
    year: "2026 – Present",
    type: "Professional Development",
  },
  {
    title: "UC-HBCU Initiative Scholar",
    org: "University of California Office of the President",
    description:
      "I researched distributed systems and sustainable computing at UC San Diego.",
    year: "2026",
    type: "Honor",
  },
  {
    title: "Matthew Henson Fellow, Kastner Research Group",
    org: "University of California, San Diego",
    description:
      "I received $12,000 to research how discarded smartphones can power compute clusters.",
    year: "2026 – Present",
    type: "Fellowship",
  },
  {
    title: "Brother 2 Brother Undergraduate Scholarship",
    org: "Alpha Phi Alpha Fraternity, Inc. — Beta Chapter",
    description:
      "I earned this scholarship for academic achievement and leadership on campus and in the community.",
    year: "2026",
    type: "Scholarship",
  },
  {
    title: "BisonHacks 2026 — 3rd Place, Best Use of ElevenLabs",
    org: "Howard University School of Business",
    description:
      "I built a real-time ASL recognition system using MediaPipe and a random forest classifier.",
    year: "2026",
    type: "Hackathon",
  },
  {
    title: "NextGen Summit Pitch Competition — Top 10 Finalist",
    org: "NextGen Summit",
    description:
      "My pitch for The Lookbook, a digital wardrobe app, earned a spot in the top 10.",
    year: "2026",
    type: "Honor",
  },
];

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  date: string;
  tags: string[];
  github: any;
  live: any;
  coverImage?: string;  // real screenshot — place file in /public/projects/
  metrics: [string, string][];
  overview: string;
  highlights: [string, string][];
  architecture: string;
  learned: string;
  result?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "lookbook",
    title: "Lookbook - Virtual Closet",
    tagline: "A digital wardrobe platform that helps users organize clothing, build outfits, and manage personal style across devices.",
    description: "Mobile wardrobe management app available on the App Store. Built a local-first SQLite architecture supporting offline access, fast search, and organization of 1,000+ clothing items per user.",
    date: "Jul 2025 - Present",
    coverImage: "/projects/lookbook-homepage.png",
    tags: ["react-native", "next.js", "typescript", "sqlite", "firebase", "tailwind"],
    github: null,
    live: "https://www.trythelookbook.com/",
    metrics: [
      ["1400+", "users"],
      ["5.0★", "App Store rating"],
      ["Unlimited", "items per wardrobe"],
      ["Offline", "first architecture"],
    ],
    overview:
      "Getting dressed shouldn't require digging through a crowded closet or wondering whether you already own something similar. The Lookbook helps users catalog their wardrobe, create outfits, and make more intentional fashion decisions by putting their entire closet in one place.",
    highlights: [
      ["SQLite engine", "local-first storage optimized for thousands of clothing items"],
      ["React Native app", "cross-platform mobile experience with native performance"],
      ["Outfit organization", "categorization, search, and wardrobe management workflows"],
      ["Next.js website", "marketing platform supporting user acquisition and product discovery"],
    ],
    architecture:
      "The application is centered around a local-first SQLite database that serves as the primary source of truth. Storing wardrobe data directly on-device allows users to instantly browse, search, and organize their collections without network dependency.\n\nA separate Next.js marketing website supports product discovery, onboarding, and distribution. The architecture prioritizes responsiveness and reliability by keeping core functionality local to the device rather than depending on remote infrastructure.",
    learned:
      "Building The Lookbook taught me that mobile performance is often determined by architecture decisions made long before users interact with the interface. Choosing a local-first approach created a noticeably faster experience and reinforced the importance of designing around user behavior rather than implementation convenience.",
  },
  {
    slug: "volunteer-portal",
    title: "It Starts With Us - Volunteer Portal",
    tagline: "Volunteers find events and log service hours. Nonprofits post opportunities, manage sign-ups, and approve hours.",
    description: "Built the volunteer portal for It Starts With Us and designed its Supabase schema for sign-ups, service hours, and role-based permissions.",
    date: "Aug 2025 - Present",
    coverImage: "/projects/volunteer-portal.png",
    tags: ["next.js", "tailwind", "supabase"],
    github: null,
    live: "https://www.itstartswithusnow.org/",
    metrics: [],
    overview:
      "I built the portal for It Starts With Us to connect volunteers with local nonprofits. A volunteer can browse opportunities, sign up, and check which events are coming up. After the event, they can log their hours for the nonprofit to review.",
    highlights: [
      ["Opportunity listings", "volunteers browse openings and sign up for events"],
      ["Personal schedule", "volunteers see their upcoming commitments"],
      ["Volunteer management", "nonprofits publish opportunities and manage participants"],
      ["Service records", "volunteers log hours and nonprofits review and approve them"],
    ],
    architecture:
      "I built the interface with Next.js and Tailwind CSS. Volunteers need to see their own schedule and hours, while organizers need to see who signed up for each opportunity.\n\nI designed the Supabase schema around those two views. Sign-ups connect volunteers to opportunities, and hour records track the time they contribute. Role-based permissions separate the ability to log hours from the authority to approve them.",
    learned:
      "Signing up for an event and completing service are separate milestones. Keeping them distinct lets volunteers plan upcoming events without counting those commitments as approved service hours.",
  },
  {
    slug: "asl-detection",
    title: "ASL Detection System",
    tagline: "A real-time computer vision system that recognizes American Sign Language gestures using machine learning.",
    description: "Built a live ASL recognition system using MediaPipe and Random Forest classification. Processes webcam input locally with confidence-based verification for reliable gesture detection.",
    date: "Feb 2026",
    result: "3rd Place + Best Use of ElevenLabs — BisonHacks 2026",
    coverImage: "/projects/asl-detection.png",  // place screenshot at public/projects/fieldwork.png
    tags: ["python", "opencv", "mediapipe", "scikit-learn", "machine-learning"],
    github: "https://github.com/armstrongterry87/BisonHacks-2026-ASL",
    live: null,
    metrics: [
      ["21", "tracked hand landmarks"],
      ["63", "input features"],
      ["15", "frame verification window"],
      ["Real-time", "local inference"],
    ],
    overview:
      "This project explored how machine learning and computer vision can improve accessibility through real-time sign language recognition. The goal was to create a fast and privacy-preserving system that runs entirely on-device.",
    highlights: [
      ["MediaPipe tracking", "extracts 21 hand landmarks from live webcam input"],
      ["Feature engineering", "generates 63-dimensional vectors for classification"],
      ["Random Forest model", "low-latency gesture recognition pipeline"],
      ["Prediction stabilization", "confidence-based filtering reduces false positives"],
    ],
    architecture:
      "The system captures live webcam frames, extracts hand landmarks through MediaPipe, transforms those landmarks into feature vectors, and passes them to a trained Random Forest classifier.\n\nTo improve reliability, predictions are validated across multiple consecutive frames before a gesture is accepted, significantly reducing instability caused by slight hand movement.",
    learned:
      "The biggest lesson was that machine learning performance depends as much on data processing and validation as it does on model selection. Robust post-processing often produces larger gains than switching to a more complex model.",
  },
  {
    slug: "hudeca",
    title: "Howard University Collegiate DECA Website",
    tagline: "The official web platform for Howard University's Collegiate DECA chapter.",
    description: "Designed and developed a production-ready website for a university organization, providing a centralized hub for chapter information, events, and member engagement.",
    date: "Aug 2025",
    coverImage: "/projects/hudeca.png",  // place screenshot at public/projects/kairos.png
    tags: ["next.js", "react", "typescript", "tailwind", "vercel"],
    github: "https://github.com/ethanxedouard/howard-deca",
    live: "https://hudeca.vercel.app/",
    metrics: [
      ["100%", "solo development"],
      ["Mobile", "responsive design"],
      ["Production", "organization website"],
      ["CI/CD", "automated deployments"],
    ],
    overview:
      "The Howard University Collegiate DECA chapter needed a modern digital presence where prospective and current members could learn about the organization, explore events, and access chapter resources. The project focused on usability, accessibility, and long-term maintainability.",
    highlights: [
      ["Responsive UI", "optimized experience across desktop, tablet, and mobile devices"],
      ["Component architecture", "reusable React components for future expansion"],
      ["Next.js performance", "fast loading pages through static generation and optimization"],
      ["Automated deployment", "continuous deployment pipeline powered by Vercel"],
    ],
    architecture:
      "A component-driven architecture was used to ensure maintainability and scalability as chapter leadership changes over time. Shared UI components reduce duplication and simplify future updates.\n\nThe application leverages Next.js for routing and rendering, Tailwind CSS for design consistency, and Vercel for hosting and deployment automation.",
    learned:
      "Building software for a real organization highlighted the importance of maintainability. Unlike personal projects, organizational software must remain usable and extensible for future contributors who may not have built the original system.",
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
