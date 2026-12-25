import { aegis } from "@/data/cases/aegis";
import { mirar } from "@/data/cases/mirar";
import { pineleap } from "@/data/cases/pineleap";
import { verity } from "@/data/cases/verity";
import type { CaseStudy, ExperienceItem, Profile, SocialLink } from "@/types/portfolio";

export const profile: Profile = {
  name: "Ukeje Analiese",
  firstName: "Analiese",
  role: "Product Designer",
  email: "ao.ukeje@gmail.com",
  avatarSrc: "/avatar-face.png"
};

/** The order here is the order on the home page and of the "next project" links. */
export const projects: CaseStudy[] = [pineleap, verity, aegis, mirar];

export const about = [
  "I’ve been designing for about two years: university projects that students and lecturers use today, then AI-powered products for startups and companies. I was also Lead Designer at the Babcock University Computer Club.",
  "Most of my work is for people with something to lose, like a deposit, a sale or a contact they won’t meet again. So I care most about what a screen says, what order things come in, and what happens when something fails.",
  "I use Claude to build prototypes, run audits and write up research. I set the brief, run the tests and decide what stays. The PineLeap and Verity case studies show what it drafted and what I changed."
];

export const experiences: ExperienceItem[] = [
  { company: "Trivalue", title: "Digital Experience Designer", date: "Oct 2025 to present" },
  { company: "Sierra", title: "Product Design Lead", date: "Jul 2024 to Aug 2025" }
];

export const education = {
  degree: "B.Sc. Information Technology",
  school: "Babcock University",
  date: "2021 to 2025"
};

export const award = { title: "Winner, BUCC Hackathon", date: "2025" };

export const tools = ["Figma", "Framer", "Claude", "ChatGPT", "Gemini", "Canva"];

export const socialLinks: SocialLink[] = [
  { text: "LinkedIn", href: "https://www.linkedin.com/in/analiese-ukeje" },
  { text: "Behance", href: "https://www.behance.net/analieseukeje12" },
  { text: "Dribbble", href: "https://dribbble.com/Anna-Designs" }
];
