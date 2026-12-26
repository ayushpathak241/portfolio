export const education = [
  { school: "VIT, Pune", detail: "B.Tech in Computer Science (AI & ML), graduating 2028", score: "CGPA 9.37" },
  { school: "Armed Forces Preparatory Institute, Kolhapur", detail: "Higher Secondary", score: "75%" },
  { school: "Kendriya Vidyalaya, Ambarnath", detail: "Senior Secondary", score: "94.3%" },
];

export const leadership = [
  { title: "Department Representative, AIML", detail: "VIT Pune", years: "2026 – Present" },
  { title: "Student Council Coordinator", detail: "Organised flagship college events with a team of 100+ volunteers.", years: "2025 – 26" },
  { title: "Anchor, Vishwa Conclave", detail: "With Shri Nitin Gadkari (MoRTH) and other esteemed dignitaries.", years: "2024 – 25", proudest: true },
];

export type Certification = { name: string; short: string; color: string; issuer: string; date: string; url: string; image: string; description: string };

export const certifications: Certification[] = [
  {
    name: "IBM DevOps and Software Engineering Professional Certificate",
    short: "IBM DevOps",
    color: "#1e3a8a",
    issuer: "IBM (Coursera)",
    date: "Oct 2026",
    url: "https://coursera.org/share/e3007ff6612ace5687404f761ab4a5a2",
    image: "/certificates/ibm-devops.jpg",
    description: "Courses on DevOps and Agile practice, Python and Flask applications, containers with Docker and Kubernetes, microservices, testing, CI/CD, security and monitoring, ending in a capstone project.",
  },
  {
    name: "FinTech: Finance Industry Transformation and Regulation",
    short: "FinTech & Regulation",
    color: "#14532d",
    issuer: "HKUST (Coursera)",
    date: "Oct 2026",
    url: "https://coursera.org/share/28a86ba6d3161883ece6689a50c138ab",
    image: "/certificates/hkust-fintech.jpg",
    description: "A four-course specialization on FinTech foundations, security and regulation (RegTech), risk management and the effect of disruptive innovation on society.",
  },
  {
    name: "Decentralized Finance (DeFi): The Future of Finance",
    short: "Decentralized Finance",
    color: "#7c2d12",
    issuer: "Duke University (Coursera)",
    date: "Oct 2026",
    url: "https://coursera.org/share/75a4e5779bf0208e9287b5de6cd1c835",
    image: "/certificates/duke-defi.jpg",
    description: "A four-course specialization on DeFi infrastructure, primitives, leading applications, opportunities and risks.",
  },
];
