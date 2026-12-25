export type ProjectSlug = "pineleap" | "verity" | "aegis" | "mirar";

/** An image placed on a coloured ground. Every number is a percentage of the ground. */
export interface Placed {
  /** Path inside `public/`. Run `npm run images` after adding a new one. */
  src: string;
  left: number;
  top: number;
  width: number;
  shape: "screen" | "phone";
}

export interface Scene {
  ground: string;
  /** The arrangement on wide covers, and on phones when it needs its own. */
  images: Placed[];
  narrow?: Placed[];
}

/** Two scenes with the same geometry, so a handle can wipe from one to the other. */
export interface ComparedScenes {
  before: Scene & { label: string };
  after: Scene & { label: string };
}

export interface Cover {
  alt: string;
  scene: Scene | ComparedScenes;
}

type Span = "full" | "wide" | "half" | "narrow";

interface PieceBase {
  span: Span;
  caption: string;
}

export type Piece = PieceBase &
  (
    | { kind: "image"; src: string; alt: string; frame?: "phone" }
    | { kind: "compare"; before: string; after: string; labels: [string, string]; alt: string; frame?: "phone" }
    | { kind: "clip"; src: string; poster: string; alt: string }
    | { kind: "phones"; images: { src: string; alt: string }[]; ground: string }
    | { kind: "rules"; rules: { value: string; meaning: string; swatch?: string }[] }
  );

export interface Fact {
  label: string;
  value: string;
}

/** A section of the written story. Add these only after Analiese has written and approved them. */
export interface StorySection {
  title: string;
  paragraphs: string[];
  pieces?: Piece[];
}

export interface Project {
  slug: ProjectSlug;
  name: string;
  tint: string;
  /** What it is and who it is for, in one sentence. */
  summary: string;
  kind: string;
  role: string;
  /** Who it was for, and when. Left out where Analiese hasn't confirmed it. */
  company?: string;
  year?: string;
  facts: Fact[];
  cover: Cover;
  pieces: Piece[];
  story?: StorySection[];
  testimonial?: { quote: string; author: string; role: string };
  external?: { href: string; label: string };
}

export interface WorkCategory {
  /** Used in the address: `?work=pineleap&type=motion`. */
  id: string;
  name: string;
  intro: string;
  thumbnail: { src: string; alt: string; position?: string };
  pieces: Piece[];
}

export interface Role {
  company: string;
  title: string;
  dates: string;
  description: string;
  /** Roles with work to show open into categories. Add one here to give another company the same view. */
  work?: { id: string; product: string; project?: ProjectSlug; categories: WorkCategory[] };
}
