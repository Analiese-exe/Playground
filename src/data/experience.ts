import type { Role } from "@/types/portfolio";

const dir = "/work/pineleap";

export const experience: Role[] = [
  {
    company: "Trivalue",
    title: "Digital Experience Designer",
    dates: "Oct 2025 to now",
    description:
      "I designed PineLeap’s web app from scratch and lead its product design, from journey mapping to interface and handoff. I also design the film and posts that explain it.",
    work: {
      id: "pineleap",
      product: "PineLeap",
      project: "pineleap",
      categories: [
        {
          id: "product",
          name: "Product design",
          intro: "Three parts of the web app, from the first version to the current one.",
          thumbnail: { src: `${dir}/goals-now.png`, alt: "", position: "0% 0%" },
          pieces: [
            {
              kind: "compare",
              span: "full",
              before: `${dir}/goals-first.png`,
              after: `${dir}/goals-now.png`,
              labels: ["First version", "Now"],
              alt: "The main list. First version: links called routes, each with view, completion and conversion counts. Now: one goal with the actions that move it forward.",
              caption: "The main list held links called routes. Now it holds goals, and the actions under each one."
            },
            {
              kind: "compare",
              span: "half",
              frame: "phone",
              before: `${dir}/profile-first.jpg`,
              after: `${dir}/profile-now.png`,
              labels: ["First version", "Now"],
              alt: "What a guest sees after scanning. First version: light, with separate cards. Now: a large photo of the founder with the same details below.",
              caption: "What a guest sees after scanning the code."
            },
            {
              kind: "image",
              span: "half",
              frame: "phone",
              src: `${dir}/phone-qr-scans.png`,
              alt: "A founder’s QR code on a phone, with three people who scanned it listed below",
              caption: "People appear on the founder’s screen as they scan."
            },
            {
              kind: "image",
              span: "full",
              src: `${dir}/create-goal.png`,
              alt: "Creating a goal in PineLeap, in a dialog over the goals page",
              caption: "Creating a goal. Actions are added to it next."
            }
          ]
        },
        {
          id: "system",
          name: "Design system",
          intro: "Tokens, components and the states between them.",
          thumbnail: { src: `${dir}/system/dash-light.png`, alt: "", position: "0% 0%" },
          pieces: [
            {
              kind: "compare",
              span: "full",
              before: `${dir}/system/dash-light.png`,
              after: `${dir}/system/dash-dark.jpg`,
              labels: ["Light", "Dark"],
              alt: "The first dashboard in the light theme and in the dark theme, with an identical layout",
              caption: "The same dashboard in both themes. Only the colour tokens change."
            },
            {
              kind: "rules",
              span: "full",
              caption: "Four rules from the July 2026 guide.",
              rules: [
                { value: "1 gold", meaning: "#D3AF37, with nine permitted uses", swatch: "#d3af37" },
                { value: "10 steps", meaning: "for spacing, from 2 to 48 pixels" },
                { value: "12 pixels", meaning: "is the smallest text anywhere" },
                { value: "2 levels", meaning: "of depth at most. Shadows only on things that float" }
              ]
            },
            {
              kind: "image",
              span: "full",
              src: `${dir}/system/c-textfield.jpg`,
              alt: "The text field in six states: at rest, hovered, in focus, filled, disabled and with an error",
              caption: "Every state of a text field, from rest to error."
            },
            {
              kind: "image",
              span: "full",
              src: `${dir}/system/c-search.jpg`,
              alt: "The search field at rest, hovered, in focus and filled in",
              caption: "The search field, with its shortcut."
            },
            {
              kind: "image",
              span: "full",
              src: `${dir}/system/context.png`,
              alt: "One card with three tabs, shown filled in on the left and empty on the right",
              caption: "One card, filled in and empty. Each empty state says what to add and why."
            }
          ]
        },
        {
          id: "motion",
          name: "Motion design",
          intro: "Three moments from the PineLeap launch film. No sound.",
          thumbnail: { src: `${dir}/film/noise.png`, alt: "", position: "50% 50%" },
          pieces: [
            {
              kind: "clip",
              span: "full",
              src: "/media/pineleap-noise",
              poster: `${dir}/film/noise.png`,
              alt: "Messages, lost cards and unanswered follow-ups pile up around a founder’s photo, then collapse to a point",
              caption: "The problem. Follow-ups pile up around one person."
            },
            {
              kind: "clip",
              span: "half",
              src: "/media/pineleap-steps",
              poster: `${dir}/film/steps.png`,
              alt: "Five actions drop in and their lines meet at the PineLeap logo",
              caption: "Five actions, one place."
            },
            {
              kind: "clip",
              span: "half",
              src: "/media/pineleap-code",
              poster: `${dir}/film/code.png`,
              alt: "A QR code draws itself, moves onto a phone, and opens into the three screens a guest sees",
              caption: "One code, and what the guest sees next."
            }
          ]
        },
        {
          id: "graphic",
          name: "Graphic design",
          intro: "Campaign posts that explain PineLeap to people who haven’t used it.",
          thumbnail: { src: `${dir}/posters/p2.png`, alt: "", position: "50% 20%" },
          pieces: [
            {
              kind: "image",
              span: "wide",
              src: `${dir}/posters/p1.png`,
              alt: "Poster: Design for the busiest moment, not the calmest. A woman in a yellow jacket checks her phone in a grey crowd",
              caption: "Design for the busiest moment, not the calmest."
            },
            {
              kind: "image",
              span: "narrow",
              src: `${dir}/posters/p3.png`,
              alt: "Poster: Every extra step is a question the user has to answer, shown as chat bubbles",
              caption: "Every extra step is a question the user has to answer."
            },
            {
              kind: "image",
              span: "narrow",
              src: `${dir}/posters/p6.png`,
              alt: "Poster: Who is PineLeap for? Five portraits in pill shapes on yellow",
              caption: "Who is PineLeap for?"
            },
            {
              kind: "image",
              span: "wide",
              src: `${dir}/posters/p2.png`,
              alt: "Poster: Met someone great? Forgot their name. A woman holds a blank name badge and winces",
              caption: "Met someone great? Forgot their name."
            }
          ]
        }
      ]
    }
  },
  {
    company: "Leadway Assurance",
    title: "Product Designer, contract",
    dates: "May to Oct 2025",
    description:
      "Led a two-person design team on a farm-monitoring dashboard for state governors, part of a public-sector agriculture project. I owned the design system, dashboard, analytics and field-officer views."
  },
  {
    company: "Ha-Shem",
    title: "Tech Intern",
    dates: "Jan to Jun 2024",
    description: "A six-month programme in front-end, design and automation. I redesigned the company website after a UX audit, and it’s live."
  }
];

export const education = [
  { title: "B.Sc. Information Technology", place: "Babcock University", dates: "2021 to 2025", detail: "Second class upper, 4.26 out of 5" },
  {
    title: "AI for Social Good Hackathon, first place",
    place: "Babcock University Computer Club",
    dates: "2025",
    detail: "Designer on a team of three, out of about 15 teams"
  }
];
