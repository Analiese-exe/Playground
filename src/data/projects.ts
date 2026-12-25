import type { Project } from "@/types/portfolio";

const gold = "#dcb63f";
const stone = "#ebe9e2";

/** The order here is the order on the home page and of the "next project" links. */
export const projects: Project[] = [
  {
    slug: "pineleap",
    name: "PineLeap",
    tint: gold,
    summary: "A web app that helps founders turn a conversation at an event into a next step.",
    kind: "B2B SaaS, desktop and mobile web",
    role: "End-to-end product design",
    company: "Trivalue",
    year: "2026",
    facts: [
      { label: "Role", value: "Digital Experience Designer, leading product design from structure to handoff" },
      { label: "Team", value: "Product owner, product manager, front-end and back-end engineers, QA" },
      { label: "When", value: "2026, ongoing" },
      { label: "Status", value: "In development, not launched yet" }
    ],
    cover: {
      alt: "PineLeap on desktop and phone. The first version is light and lists links called routes. The current one is dark and organised around goals.",
      scene: {
        before: {
          label: "First version",
          ground: stone,
          images: [
            { src: "/work/pineleap/goals-first.png", left: 7, top: 13, width: 84, shape: "screen" },
            { src: "/work/pineleap/profile-first.jpg", left: 72, top: 41, width: 21, shape: "phone" }
          ],
          narrow: [
            { src: "/work/pineleap/goals-first.png", left: 6, top: 9, width: 132, shape: "screen" },
            { src: "/work/pineleap/profile-first.jpg", left: 52, top: 36, width: 40, shape: "phone" }
          ]
        },
        after: {
          label: "Now",
          ground: gold,
          images: [
            { src: "/work/pineleap/goals-now.png", left: 7, top: 13, width: 84, shape: "screen" },
            { src: "/work/pineleap/profile-now.png", left: 72, top: 41, width: 21, shape: "phone" }
          ],
          narrow: [
            { src: "/work/pineleap/goals-now.png", left: 6, top: 9, width: 132, shape: "screen" },
            { src: "/work/pineleap/profile-now.png", left: 52, top: 36, width: 40, shape: "phone" }
          ]
        }
      }
    },
    pieces: [
      {
        kind: "compare",
        span: "full",
        before: "/work/pineleap/code-first.png",
        after: "/work/pineleap/code-now.png",
        labels: ["First version", "Now"],
        alt: "Showing a QR code. First version: a dialog called Conference Mode with a preview button. Now: the founder’s photo and name above the code.",
        caption: "Showing your code at an event. It began as “Conference Mode” and became your own profile."
      },
      {
        kind: "image",
        span: "half",
        src: "/work/pineleap/action-first.png",
        alt: "The first version of editing a route: four numbered sections in one long form",
        caption: "First version. Setting up a link meant one long form in four sections."
      },
      {
        kind: "image",
        span: "half",
        src: "/work/pineleap/add-action.png",
        alt: "A dialog titled What should people get, with five choices such as share a file and book a meeting",
        caption: "Now. The same job starts with one question, split into short steps."
      },
      {
        kind: "phones",
        span: "full",
        ground: gold,
        images: [
          { src: "/work/pineleap/phone-share.png", alt: "Add a connection on a phone, with the event, goal and first action already filled in" },
          { src: "/work/pineleap/phone-qr-scans.png", alt: "The QR code on a phone with a list of three people who scanned it" },
          { src: "/work/pineleap/phone-deck.png", alt: "A guest reading a shared pitch deck on their phone" },
          { src: "/work/pineleap/phone-booked.png", alt: "Booking confirmed on the guest’s phone" }
        ],
        caption: "The founder checks what they’re sharing and shows the code. The guest reads the deck and books a call."
      },
      {
        kind: "image",
        span: "half",
        src: "/work/pineleap/record-before.png",
        alt: "September design: a page for one conversation with a single progress timeline",
        caption: "September. One page for each conversation, tied to one goal."
      },
      {
        kind: "image",
        span: "half",
        src: "/work/pineleap/record-after.png",
        alt: "November design: one person with two goals, each with its own status and actions",
        caption: "November. One page for each person, holding every goal you share."
      },
      {
        kind: "image",
        span: "full",
        src: "/work/pineleap/booking-desktop.png",
        alt: "The page where a guest picks a date and time for a call",
        caption: "The page a guest sees when they book. Names and numbers in these screens are sample data."
      }
    ]
  },
  {
    slug: "verity",
    name: "Verity",
    tint: "#bfe0cd",
    summary: "A money app that tells Nigerian shop owners what changed in their business, in plain words.",
    kind: "Finance, mobile app and desktop web",
    role: "UX, interface and design system",
    company: "Contract work",
    year: "2026",
    facts: [
      { label: "Role", value: "Product designer, contract: UX, interface, design system and prototype" },
      { label: "When", value: "August to December 2026" },
      { label: "Status", value: "Designed and prototyped, not launched yet" }
    ],
    cover: {
      alt: "Verity’s desktop home screen with the money a shop has left to spend, beside a phone asking what each payment was for",
      scene: {
        ground: "#bfe0cd",
        images: [
          { src: "/work/verity/d-home.png", left: 26, top: 12, width: 92, shape: "screen" },
          { src: "/work/verity/m-check.png", left: 7, top: 27, width: 26, shape: "phone" }
        ],
        narrow: [
          { src: "/work/verity/d-home.png", left: 20, top: 9, width: 150, shape: "screen" },
          { src: "/work/verity/m-check.png", left: 7, top: 30, width: 46, shape: "phone" }
        ]
      }
    },
    pieces: [
      {
        kind: "image",
        span: "full",
        src: "/work/verity/d-sales.png",
        alt: "Verity’s sales page on desktop, listing sales with who paid and how",
        caption: "Sales on desktop, for owners who run the shop from a laptop."
      },
      {
        kind: "phones",
        span: "full",
        ground: "#bfe0cd",
        images: [
          { src: "/work/verity/m-check.png", alt: "Questions about unclear payments, each with a yes button and a something else button" },
          { src: "/work/verity/m-sale.png", alt: "Recording a sale by picking items, with a running total on the button" },
          { src: "/work/verity/m-owe.png", alt: "Money the shop owes suppliers, sorted by due date" }
        ],
        caption: "Verity asks a short question when it isn’t sure what a payment was. Owners can also record sales and see what they owe."
      },
      {
        kind: "phones",
        span: "full",
        ground: "#e9efea",
        images: [
          { src: "/work/verity/m-promise.png", alt: "Before connecting a bank account, a list of what Verity can and cannot do" },
          { src: "/work/verity/m-fail.png", alt: "A failed connection that says nothing changed, with try again and upload a statement" }
        ],
        caption: "Connecting a bank account, before and after. Verity says what it can’t do first, and offers another way in if the connection fails."
      }
    ]
  },
  {
    slug: "aegis",
    name: "Aegis",
    tint: "#ee7a3c",
    summary: "A property app for Nigeria that holds a buyer’s deposit until the checks are done.",
    kind: "Real estate and escrow, mobile app",
    role: "Product design",
    facts: [
      { label: "Role", value: "Product design: flows, interface and interface writing" },
      { label: "Platform", value: "Mobile app" },
      { label: "Covers", value: "Search, chat, reservation, payment, tracking and disputes" }
    ],
    cover: {
      alt: "Three Aegis screens: the legal steps before paying, the deposit held in escrow, and a frozen reservation",
      scene: {
        ground: "#ee7a3c",
        images: [
          { src: "/work/aegis/roadmap.png", left: 7, top: 11, width: 26.5, shape: "phone" },
          { src: "/work/aegis/secured.png", left: 36.75, top: 24, width: 26.5, shape: "phone" },
          { src: "/work/aegis/frozen.png", left: 66.5, top: 37, width: 26.5, shape: "phone" }
        ],
        narrow: [
          { src: "/work/aegis/roadmap.png", left: 5, top: 7, width: 44, shape: "phone" },
          { src: "/work/aegis/secured.png", left: 52, top: 22, width: 44, shape: "phone" }
        ]
      }
    },
    pieces: [
      {
        kind: "phones",
        span: "full",
        ground: "#ee7a3c",
        images: [
          { src: "/work/aegis/search.png", alt: "Property search with offers and nearby listings" },
          { src: "/work/aegis/map.png", alt: "The same listings on a map with prices" },
          { src: "/work/aegis/property.png", alt: "A property page with photos, the agent and a request a tour button" },
          { src: "/work/aegis/chat.png", alt: "Chat with an agent about the price" }
        ],
        caption: "Finding a place: list, map, property page and a chat with the agent."
      },
      {
        kind: "phones",
        span: "full",
        ground: "#f3ece6",
        images: [
          { src: "/work/aegis/roadmap.png", alt: "The legal roadmap shown before payment, with every check still pending" },
          { src: "/work/aegis/secured.png", alt: "Funds secured, with the same checks now showing progress" }
        ],
        caption: "Before and after paying. The list of checks you agree to is the list you then follow."
      },
      {
        kind: "phones",
        span: "full",
        ground: "#f3ece6",
        images: [
          { src: "/work/aegis/report.png", alt: "Reporting a problem, with a category, a description and evidence" },
          { src: "/work/aegis/frozen.png", alt: "Reservation frozen, saying the seller cannot touch the money" },
          { src: "/work/aegis/cancel.png", alt: "Final confirmation before cancelling and asking for a refund" }
        ],
        caption: "When something goes wrong: report it, freeze the reservation, or cancel and ask for a refund."
      }
    ],
    external: {
      href: "https://www.behance.net/gallery/244006509/Aegis-Real-Estate-Escrow-UX-Case-Study?platform=direct",
      label: "Aegis on Behance"
    }
  },
  {
    slug: "mirar",
    name: "Mirar",
    tint: "#b9d9f0",
    summary: "A bill tracker that opens on the one number you need: what must be in your account today.",
    kind: "Personal finance, mobile app",
    role: "Interface design, logo and brand",
    company: "Freelance",
    facts: [
      { label: "Role", value: "Interface design, logo and brand" },
      { label: "Client", value: "Charles Grant" },
      { label: "Platform", value: "Mobile app, in light and dark" }
    ],
    cover: {
      alt: "Mirar’s home screen with bills due and with none, in light and in dark",
      scene: {
        before: {
          label: "Light",
          ground: "#b9d9f0",
          images: [
            { src: "/work/mirar/home-light.png", left: 17, top: 13, width: 30, shape: "phone" },
            { src: "/work/mirar/empty-light.png", left: 53, top: 27, width: 30, shape: "phone" }
          ],
          narrow: [
            { src: "/work/mirar/home-light.png", left: 6, top: 9, width: 48, shape: "phone" },
            { src: "/work/mirar/empty-light.png", left: 58, top: 24, width: 48, shape: "phone" }
          ]
        },
        after: {
          label: "Dark",
          ground: "#86a9c4",
          images: [
            { src: "/work/mirar/home-dark.png", left: 17, top: 13, width: 30, shape: "phone" },
            { src: "/work/mirar/empty-dark.png", left: 53, top: 27, width: 30, shape: "phone" }
          ],
          narrow: [
            { src: "/work/mirar/home-dark.png", left: 6, top: 9, width: 48, shape: "phone" },
            { src: "/work/mirar/empty-dark.png", left: 58, top: 24, width: 48, shape: "phone" }
          ]
        }
      }
    },
    pieces: [
      {
        kind: "image",
        span: "full",
        src: "/Mirar descp images/Bill and bill details/bills page light mode.png",
        alt: "Three Mirar screens: adding a bill, the list of bills and the details of one bill",
        caption: "Adding a bill, the full list, and one bill with the account that pays it."
      },
      {
        kind: "image",
        span: "half",
        src: "/Mirar descp images/Accounts/account and account details  light mode.png",
        alt: "Account cards, and one account with the minimum it needs and the bills assigned to it",
        caption: "Accounts. Each one shows the minimum it needs."
      },
      {
        kind: "image",
        span: "half",
        src: "/Mirar descp images/Notifications/notifications page light mode.png",
        alt: "A list of notifications, and one that says how much is missing for a bill",
        caption: "Notifications name the bill, the account and the shortfall."
      }
    ],
    testimonial: {
      quote:
        "I hired Analiese to design the UI for a personal app, and she was brilliant. Her work is genuinely creative, the kind that makes you feel like this is where design is heading. Beyond the work itself, she was reliable, proactive, and always kept me in the loop. That combination is rare. I highly recommend her.",
      author: "Charles Grant",
      role: "Vice President, JP Morgan Chase"
    },
    external: {
      href: "https://www.behance.net/gallery/246269121/Mirar-Bill-Tracking-App?platform=direct",
      label: "Mirar on Behance"
    }
  }
];
