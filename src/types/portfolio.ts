export type ProjectSlug = "pineleap" | "verity" | "aegis" | "mirar";

export type ThemeMode = "light" | "dark";

export interface FigureItem {
  /** Path inside `public/`. Run `npm run images` after adding a new one. */
  src: string;
  alt: string;
  caption?: string;
}

/**
 * One block of a case study section. A plain string is a paragraph, which may
 * contain links written as [text](https://...).
 */
export type Block =
  | string
  | { list: string[] }
  | { table: { caption: string; head: string[]; rows: string[][] } }
  | { cost: string }
  | { figures: FigureItem[]; layout: "phones" | "wide" | "pair" };

export interface CaseSection {
  id: string;
  /** Short label for the contents list. */
  nav: string;
  title: string;
  blocks: Block[];
}

export type Cover =
  | { kind: "screens"; desktop: string; phone: string; alt: string }
  | { kind: "photo"; src: string; alt: string };

export interface Fact {
  label: string;
  value: string;
}

export interface Testimonial {
  author: string;
  role: string;
  quote: string;
}

export interface CaseStudy {
  slug: ProjectSlug;
  name: string;
  /** Finishes the sentence on the home page: "I design products that help people ..." */
  helps: string;
  headline: string;
  intro: string;
  card: Fact[];
  facts: Fact[];
  /** The whole story in three short answers, for someone with one minute. */
  brief: Fact[];
  cover: Cover;
  sections: CaseSection[];
  testimonial?: Testimonial;
  external?: { href: string; label: string };
}

export interface ExperienceItem {
  company: string;
  title: string;
  date: string;
}

export interface SocialLink {
  text: string;
  href: string;
}

export interface Profile {
  name: string;
  firstName: string;
  role: string;
  email: string;
  avatarSrc: string;
}
