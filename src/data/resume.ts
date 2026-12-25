/**
 * Analiese's CV of 9 November 2026, in their wording. The /resume page shows this,
 * and scripts/build-cv.mjs prints that page to public/Analiese-Ukeje-CV.pdf.
 */
export const resume = {
  title: "Product Designer (UX), B2B SaaS and AI products",
  summary:
    "Product designer with 2+ years’ experience designing B2B SaaS, AI-powered and public-sector products, from user research and journey mapping through information architecture, high-fidelity UI and coded prototypes. Designed PineLeap’s web app from scratch at Trivalue (UK, remote) and leads its end-to-end design. Prototypes in code with Claude Code and works with developers from feasibility checks to design QA.",
  roles: [
    {
      title: "Digital Experience Designer (Product Design)",
      company: "Trivalue, Lancaster, UK (remote)",
      dates: "Oct 2025 to now",
      note: "PineLeap: a web app helping business owners and investors manage key relationships (launching soon)",
      points: [
        "Designed PineLeap’s web app from scratch and lead its end-to-end product design, from user research and journey mapping to high-fidelity UI and handoff.",
        "Wrote the UX architecture document, about 7,000 words, that developers build from.",
        "Cut sign-up and setup from about 10 screens to 5, and reduced mobile creation and event-sharing flows to a single step.",
        "Caught missing and poorly built screens, modals and features across about 8 UX audits of implemented builds, and agreed feasibility with developers before committing to features.",
        "Built light and dark themes on the design system using Figma variables and auto layout.",
        "Validated key flows before build with six rounds of HTML, CSS and JavaScript prototypes built in Claude Code."
      ]
    },
    {
      title: "Product Designer (Contract)",
      company: "Leadway Assurance Company Limited, Lagos",
      dates: "May 2025 to Oct 2025",
      note: "Public-sector agriculture project",
      points: [
        "Led a two-person design team on a large-scale farm-monitoring dashboard for state governors, owning its design system, dashboard, analytics and field-officer views.",
        "Brought farm status, active farms, crop health index, alerts and interventions needed into one view, with maps, farm reports and plot records fed by field officers’ crop photos and findings.",
        "Translated stakeholder requirements into wireframes and high-fidelity Figma interfaces, confirmed feasibility with developers, and presented the final design to Leadway leadership."
      ]
    },
    {
      title: "Tech Intern",
      company: "Ha-Shem Limited, Lagos",
      dates: "Jan 2024 to Jun 2024",
      note: "Six-month programme in front-end development, design and workflow automation",
      points: [
        "Redesigned the company website after a UX audit (now live), and designed and built a client event website.",
        "Designed Chatflix, a concept watch-party feature for Netflix, from ideation to high-fidelity designs as the final project."
      ]
    }
  ],
  projects: [
    {
      title: "Rodney, AI study web app for neurodiverse learners, 2025",
      points: [
        "Won the 2025 AI for Social Good Hackathon (Babcock University Computer Club, about 15 teams) as the designer on a 3-person team; owned UX/UI, UX copy and branding."
      ]
    },
    {
      title: "Grant Management Platform, Babcock University",
      points: [
        "Designed the platform from scratch, turning a multi-field grant application into a 3-step flow; shipped with the development team and used by about 20 lecturers."
      ]
    }
  ],
  skills: [
    {
      label: "UX and product",
      value:
        "User research, usability testing, surveys, journey mapping, user flows, information architecture, interaction design, wireframing, prototyping, high-fidelity UI, dashboards and maps, design QA, AI feature design"
    },
    {
      label: "Design systems and accessibility",
      value: "Component libraries, design tokens, Figma variables, auto layout, WCAG contrast, text-to-speech"
    },
    { label: "Front-end and AI", value: "HTML, CSS, JavaScript, prototyping with Claude Code, n8n, Make, Power Automate" },
    { label: "Tools", value: "Figma, FigJam, Tokens Studio, Framer, Vercel, Claude Code" }
  ],
  education: [
    "B.Sc. Information Technology, Second Class Upper (2:1), CGPA 4.26/5.00, Babcock University, Sep 2021 to Jul 2025",
    "Responsive Web Design (freeCodeCamp); Complete Web and Mobile Design (Zero to Mastery)"
  ],
  location: "Lagos, Nigeria (UTC+1), open to remote"
};
