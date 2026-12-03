// All portfolio copy and links live here so they can be edited without touching layout code.
// Only verified facts belong in this file: no invented statistics, IDs, dates or links.

export const person = {
  name: "Muhammad Zulqarnain Bhatti",
  nameLines: ["Muhammad", "Zulqarnain", "Bhatti"],
  positioning: ["Red Teaming", "VAPT", "Offensive Security"],
  headline: ["Understanding Systems.", "Challenging Boundaries.", "Building Stronger Security."],
  description:
    "Cybersecurity professional specializing in offensive security, Red Teaming, Vulnerability Assessment and Penetration Testing, with a strong focus on practical security research and web application security.",
  role: "Founder & CEO",
  organization: "Z3X Cybersecurity Academy",
  email: "m.zulqarnain.bhati@gmail.com",
  linkedIn: "https://www.linkedin.com/in/muhammadzulqarnainbhatti",
  github: "https://github.com/Zulqarnain-Bhatti",
} as const;

// Small status note in the hero. Neutral by default: it does not claim availability for work.
export const status = {
  label: "Open to conversations",
  detail: "Offensive security, research and collaboration",
} as const;

export const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Expertise", id: "expertise" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Education", id: "education" },
  { label: "Certifications", id: "certifications" },
  { label: "Contact", id: "contact" },
] as const;

export const about = {
  statement:
    "I am a cybersecurity professional focused on Red Teaming, VAPT, penetration testing and offensive security. My work combines technical exploration, practical security projects and hands-on lab environments to understand how systems behave, where weaknesses exist and how they can be secured.",
  overview: [
    { label: "Education", values: ["BS Cyber Security — Air University"], note: "Completed 2025" },
    { label: "Leadership", values: ["Founder & CEO — Z3X Cybersecurity Academy"] },
    {
      label: "Focus",
      values: [
        "Offensive Security",
        "Web Application Security",
        "Python Development and Automation",
      ],
    },
  ] as { label: string; values: string[]; note?: string }[],
};

export const expertise = [
  {
    id: "offensive",
    title: "Offensive Security",
    items: [
      "Red Teaming",
      "VAPT",
      "Penetration Testing",
      "Vulnerability Assessment",
      "Enumeration",
      "Exploitation Fundamentals",
      "Web Application Security",
    ],
  },
  {
    id: "tools",
    title: "Security Tools",
    items: [
      "Nmap",
      "Burp Suite",
      "Gobuster",
      "Metasploit",
      "Wireshark",
      "Steghide",
      "Ghidra",
      "Kali Linux",
    ],
  },
  {
    id: "technical",
    title: "Technical",
    items: ["Python", "Automation", "Linux", "Networking", "HTTP"],
  },
] as const;

export const methodology = [
  {
    title: "Reconnaissance",
    description:
      "Gather information about the authorized target and understand its attack surface.",
  },
  {
    title: "Enumeration",
    description:
      "Identify accessible services, technologies, endpoints and other exposed components.",
  },
  {
    title: "Vulnerability Discovery",
    description: "Analyze discovered attack surfaces for potential weaknesses.",
  },
  {
    title: "Exploitation",
    description: "Validate vulnerabilities through controlled and authorized exploitation.",
  },
  {
    title: "Privilege Escalation",
    description:
      "Assess whether additional privileges can be obtained within the authorized environment.",
  },
  {
    title: "Post-Exploitation",
    description: "Evaluate the impact and access available after successful exploitation.",
  },
  {
    title: "Reporting",
    description: "Document findings, evidence, impact and remediation guidance.",
  },
] as const;

// Add real links here when they exist, e.g. { label: "Source code", href: "https://..." }.
// A project with an empty list shows no link buttons.
export type ProjectLink = { label: string; href: string };

export const projects = {
  aegis: {
    number: "01",
    title: "Aegis WAF",
    category: "Web Application Security",
    description:
      "A Web Application Firewall project designed to protect websites from malicious web traffic and common web-based attacks.",
    links: [] as ProjectLink[],
  },
  nexbank: {
    number: "02",
    title: "NexBank",
    category: "Security Testing / Web Application",
    description:
      "NexBank is a demo banking web application used as an environment for security testing and attack simulation with Aegis WAF.",
    links: [] as ProjectLink[],
  },
  ctf: {
    number: "03",
    title: "CTF Security Labs",
    category: "Offensive Security / CTF",
    description:
      "Hands-on cybersecurity challenges focused on enumeration, web security, authentication, authorization, HTTP requests, session handling, parameter testing and vulnerability discovery.",
    topics: [
      "Enumeration",
      "Web Security",
      "Authentication",
      "Authorization",
      "HTTP Requests",
      "Session Handling",
      "Parameter Testing",
      "Vulnerability Discovery",
    ],
    links: [] as ProjectLink[],
  },
};

export const labs = [
  "TryHackMe",
  "Hack The Box",
  "HTB Academy",
  "PortSwigger Web Security Academy",
  "picoCTF",
  "Local Vulnerable Labs",
] as const;

export type ExperienceItem = {
  kind: string;
  title: string;
  role: string;
  description: string;
  date?: string;
  location?: string;
  associated?: string[];
};

export const experience: ExperienceItem[] = [
  {
    kind: "Internship",
    title: "Zynvex Solutions",
    role: "Cybersecurity Intern",
    description: "Selected for a Cybersecurity internship opportunity with Zynvex Solutions.",
  },
  {
    kind: "Workshop",
    title: "5th Digital Pakistan Cybersecurity Hackathon Workshop",
    role: "Hands-on cybersecurity workshop",
    description:
      "A hands-on cybersecurity workshop held as part of the 5th Digital Pakistan Cybersecurity Hackathon.",
    date: "14–16 September 2026",
    location: "Institute of Southern Punjab, Multan",
    associated: ["Ministry of IT & Telecom", "Ignite Pakistan", "Trillium"],
  },
  {
    kind: "Team selection",
    title: "Team Shadow Attacker",
    role: "Team member — onsite 5th Digital Pakistan Cybersecurity Hackathon",
    description:
      "Selected as a member of Team Shadow Attacker for the onsite 5th Digital Pakistan Cybersecurity Hackathon.",
    date: "November 2026",
  },
];

export const education = {
  degreeLines: ["Bachelor of Science", "in Cyber Security"],
  institution: "Air University",
  completed: "2025",
} as const;

export const publication = {
  title: "Cybersecurity",
  subtitle: "From Fundamentals to Ethical Hacking",
  author: "Muhammad Zulqarnain Bhatti",
  edition: "First Edition",
  year: "2026",
  chapters: "20",
  pages: "611",
} as const;

export const academy = {
  name: "Z3X Cybersecurity Academy",
  role: "Founder & CEO",
  tagline: ["Learn.", "Practice.", "Grow."],
  description:
    "Building practical cybersecurity skills through structured learning, real-world projects and hands-on ethical hacking education.",
} as const;

// Carried over unchanged from the previous version of the site.
export type Certification = { title: string; issuer: string; credentialId?: string; url?: string };

export const certifications: Certification[] = [
  {
    title: "Cybersecurity",
    issuer: "ADBI Institute",
    credentialId: "197069-179-008-4749",
    url: "https://elearning-adbi.org/certificate-verifier/?&code=197069-179-008-4749",
  },
  {
    title: "Make In-house Hacking and Pentesting Lab",
    issuer: "CodeRed",
    credentialId: "519949",
  },
  { title: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy" },
  { title: "Cyber Security Course", issuer: "BanoQabil / Alkhidmat", credentialId: "SR#108303" },
  { title: "Certified Cyber Security Course", issuer: "LRN UK" },
  { title: "Certified Python Programming Course", issuer: "LRN UK" },
  { title: "Certified Web Design Course", issuer: "Digital Flare" },
  { title: "Certified Graphic Design Course", issuer: "Digital Flare" },
];

export const contact = {
  headlineLines: ["Let's Build", "Something", "Meaningful."],
  text: "Open to meaningful conversations around offensive security, cybersecurity research, penetration testing and technical collaboration.",
} as const;
