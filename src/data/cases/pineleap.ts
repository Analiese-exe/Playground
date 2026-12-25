import type { CaseStudy } from "@/types/portfolio";

const dir = "/work/pineleap";

export const pineleap: CaseStudy = {
  slug: "pineleap",
  name: "PineLeap",
  helps: "follow up after a meeting",
  headline: "Helping founders hand over the next step before the conversation ends",
  intro:
    "PineLeap is a web app for founders who meet investors, customers and partners, often at events. Before a meeting they decide what the other person should do next, like read the deck or book a call. During it they show a QR code, and the other person does it on their own phone.",
  card: [
    { label: "For", value: "Founders meeting investors and partners" },
    { label: "Product", value: "Web app, desktop and mobile" },
    { label: "I did", value: "Research, structure, flows, interface, design system" },
    { label: "Stage", value: "In handoff, an earlier version on staging" }
  ],
  facts: [
    { label: "Role", value: "Product designer: research, information architecture, flows, interface, prototypes, design system, handoff" },
    { label: "Team", value: "A stakeholder who set strategy and pricing, and the engineers building the app" },
    { label: "Timeline", value: "September to December 2026" },
    { label: "Platforms", value: "Desktop web, mobile web and the pages guests open" }
  ],
  brief: [
    {
      label: "Problem",
      value:
        "Interest fades between meeting someone and following up. And in testing, new users couldn’t work out how to set PineLeap up to fix that."
    },
    {
      label: "What I did",
      value:
        "Ran two usability tests, replaced the product tour with a short guided run, and rebuilt the app around one record per person."
    },
    {
      label: "Result",
      value:
        "Showing your QR code went from five taps to two, counted in the design files. All 17 test findings led to a change. No usage numbers yet."
    }
  ],
  cover: {
    kind: "screens",
    desktop: `${dir}/booking-desktop.png`,
    phone: `${dir}/phone-qr-scans.png`,
    alt: "PineLeap on a phone showing a founder’s QR code and three people who scanned it, in front of the desktop page where a guest books a call"
  },
  sections: [
    {
      id: "first-run",
      nav: "First run",
      title: "I replaced the tour with doing the real thing once",
      blocks: [
        "My first onboarding was a four-step tour to read and a setup card. In November I tested it with two people, one at a time, on a phone. The first finished sign-up and couldn’t set anything up. They said the wizard “isn’t doing anything”. The second said it “feels too techy”, got bored and stopped.",
        "Both had failed at doing, not at reading. So I prototyped five different first runs, compared them, and chose the one where you build one real goal, add one action and share it once.",
        {
          figures: [
            {
              src: `${dir}/add-action.png`,
              alt: "PineLeap dialog titled What should people get? with choices to share a file, book a meeting, send a link, collect information or register for an event",
              caption: "Choosing an action. Each option says what the other person gets, not what the feature is called."
            }
          ],
          layout: "wide"
        },
        {
          table: {
            caption: "What I saw in the two tests, and what I changed",
            head: ["What I saw", "What I changed"],
            rows: [
              ["They couldn’t set it up alone", "The first run builds one goal, one action and one share, one tap at a time"],
              ["They thought the example email was already typed in", "No example values inside fields"],
              ["“Access rules” meant nothing to them", "It now says “Who can open this”"],
              ["They didn’t know what the QR code was for", "One line says who scans it and what they get"],
              ["Create did nothing and gave no reason", "The button stays active and points to what’s missing"]
            ]
          }
        },
        {
          cost: "It slows down people who are already confident. I kept it to one action and at most one field to fill in, and I still need to prove it: the next test is five new users, and I want at least four to finish without help."
        }
      ]
    },
    {
      id: "one-person",
      nav: "One record per person",
      title: "One person, one record",
      blocks: [
        "PineLeap used to create a “conversation” for each goal. Meet an investor under two goals and they became two rows in your list, with your notes split between them.",
        "I moved to three levels. The connection is the person. Their goals sit inside, each with its own status. Every scan is an entry in the history. I renamed Conversations to Connections and cut nine statuses to three: Pending, Completed and Unsuccessful.",
        {
          figures: [
            {
              src: `${dir}/record-before.png`,
              alt: "September design: a page for Sarah Johnson tied to a single goal, with a progress timeline",
              caption: "September. The page is one conversation about one goal."
            },
            {
              src: `${dir}/record-after.png`,
              alt: "Later design: one person’s record with two goals, Get investment marked Pending and Find partners marked Completed",
              caption: "After. One person, two goals, each with its own status."
            }
          ],
          layout: "pair"
        },
        {
          cost: "The rename touched every screen and pushed the design further ahead of the build. Totals can also differ now, because one person can hold several goals, so every label says whether it counts people or goals."
        }
      ]
    },
    {
      id: "blocked-steps",
      nav: "Blocked steps",
      title: "When a step is blocked, say why and fix it there",
      blocks: [
        "In September I mapped a new user’s first session and found a chain of locks. No calendar meant no meeting action, no action meant no live goal, and no live goal meant you couldn’t add anyone. One dialog had three empty pickers and a disabled button, with nothing to explain either. A review I ran with Claude logged 18 issues, and nine were this same one.",
        "I wrote one rule for all of them. A blocked step says what is blocked and why, and gives you the one control that unblocks it. If something will never apply to you, you don’t see it.",
        {
          figures: [
            {
              src: `${dir}/blocked-step.png`,
              alt: "Start conversation dialog where the goal Close seed round has no live actions yet, with an Add action button beside the message",
              caption: "The goal has nothing to share yet, so the dialog says so and offers the fix."
            }
          ],
          layout: "wide"
        },
        "The November tests showed the rule didn’t go far enough. People still pressed Create without a file and got stuck. Now buttons stay active, move you to the missing field and say what it needs.",
        { cost: "More words on the screen. I trimmed them in later rounds." }
      ]
    },
    {
      id: "sharing",
      nav: "Sharing at an event",
      title: "Two taps to the code, because you’re standing up",
      blocks: [
        "Founders use this part mid-conversation, holding a phone in one hand. The button to start used to sit below the tabs and was called “Start a conversation”. I moved it to the top and named it “Add a connection”. The event, goal and first action are filled in, so the code is two taps away.",
        {
          figures: [
            {
              src: `${dir}/phone-share.png`,
              alt: "Add a connection screen with event, goal and first action already chosen, and a Show my QR code button",
              caption: "1. Check what you’re sharing."
            },
            {
              src: `${dir}/phone-qr-scans.png`,
              alt: "QR code screen with a list of three people who have scanned it and buttons to add a photo and note",
              caption: "2. Show the code. Scans appear below it."
            },
            {
              src: `${dir}/phone-booked.png`,
              alt: "Guest page confirming a 30 minute call on Friday 22 May at 11:00",
              caption: "3. The guest books on their own phone."
            }
          ],
          layout: "phones"
        }
      ]
    },
    {
      id: "dropped",
      nav: "Tried and dropped",
      title: "What I tried and dropped",
      blocks: [
        {
          list: [
            "A bottom tab bar on mobile. It follows phone-app guidelines, but PineLeap runs in a browser that already has a bar there. I went back to a menu two days later, and it still needs testing.",
            "Several goals behind one QR code. It would have split the history of a single meeting.",
            "Every form on one long screen. A tester called it “too hectic”, so forms became short steps.",
            "A “Most popular” label on pricing. We had no data to support it, so it says “Recommended”."
          ]
        }
      ]
    },
    {
      id: "ai",
      nav: "Working with AI",
      title: "How I worked with Claude",
      blocks: [
        "I worked with Claude throughout. It built much of the Figma file and the prototypes, wrote up research and ran audits. I set the briefs, ran the tests, chose between options and threw things out.",
        "Its first contact page had four tabs: About, Goals, Messages and History. I cut it to three and put Goals first. It also filled a dashboard with “Conversion rate 43%, +12%”, a number that came from nowhere, so I removed it. When it kept designing for ideas I had already cut, I rewrote the product as six objects, and we worked from those."
      ]
    },
    {
      id: "outcome",
      nav: "Where it stands",
      title: "Where it stands",
      blocks: [
        "The design is in handoff. An earlier version ran on staging in November. I compared staging with the design across 35 screens and gave the engineers a written build guide. There are no usage numbers yet, so I won’t claim any.",
        "I’ll know it works when:",
        {
          list: [
            "Four out of five new users finish the first run without help, and can explain what a goal, an action and a connection are.",
            "Someone can find where one investor stands without a wrong turn.",
            "A founder can get from the dashboard to their QR code in seconds, standing up, with one hand."
          ]
        },
        "If I started again, I’d interview five founders before drawing anything."
      ]
    }
  ]
};
