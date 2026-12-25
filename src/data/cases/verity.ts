import type { CaseStudy } from "@/types/portfolio";

const dir = "/work/verity";

export const verity: CaseStudy = {
  slug: "verity",
  name: "Verity",
  helps: "see where their money went",
  headline: "A money app for Nigerian shop owners who don’t keep books",
  intro:
    "Verity reads a shop owner’s bank and POS transactions and tells them, in plain words, what changed in their money and why. It started as a phone app and grew into a small ERP for the whole shop.",
  card: [
    { label: "For", value: "Market traders and small shop owners in Nigeria" },
    { label: "Product", value: "Phone app, desktop web and ERP" },
    { label: "I did", value: "UX, interface, design system, prototyping" },
    { label: "Stage", value: "Before launch, designed and prototyped" }
  ],
  facts: [
    { label: "Role", value: "Product designer, contract: UX, interaction, interface, design system, prototyping" },
    { label: "Team", value: "I made the UX decisions. The founder made the business ones, including the scope of version one and the move to an ERP" },
    { label: "Timeline", value: "August to December 2026" },
    { label: "Delivered", value: "83 phone screens, 69 desktop frames, a design system and a clickable ERP prototype with 22 user flows" }
  ],
  brief: [
    {
      label: "Problem",
      value:
        "Owners can see their balance but not what is really theirs to spend. Accounting software expects books, and bookkeeping apps expect typing. Many of these owners do neither."
    },
    {
      label: "What I did",
      value:
        "Designed around one question: can I pay my supplier today, and if not, what took the money? Every answer links to the payments behind it."
    },
    {
      label: "Result",
      value:
        "A finished design and prototype with no dead ends. It hasn’t launched, and no shop owner has used it yet."
    }
  ],
  cover: {
    kind: "screens",
    desktop: `${dir}/d-home.png`,
    phone: `${dir}/m-check.png`,
    alt: "Verity on desktop showing money in all accounts with the amount left to spend, and on a phone asking what four payments were for"
  },
  sections: [
    {
      id: "problem",
      nav: "The problem",
      title: "Sales grow, and the money still disappears",
      blocks: [
        "In [Moniepoint’s 2025 survey of small businesses](https://techcabal.com/2025/10/18/moniepoint-report-38-percent-nigerias-smes-profit-below-10000-naira-daily/), 65% said revenue grew, 47% said profit did, and 79% said costs went up. An owner can have a good month and not know why the account is empty.",
        "Money arrives by transfer, POS and cash, often across several banks, and each bank app shows only its own. Many of the people we designed for don’t read easily. That ruled out charts, jargon and long forms from the start."
      ]
    },
    {
      id: "left-to-spend",
      nav: "Left to spend",
      title: "Never show the balance without what’s already owed",
      blocks: [
        "₦11 million in the bank looks like ₦11 million to spend. It isn’t, when suppliers and rent are due. So the balance always has a second number under it: what’s left after the money you owe. I went back and forth on removing it, then put it back, because the balance alone gives the wrong answer.",
        {
          figures: [
            {
              src: `${dir}/d-home.png`,
              alt: "Verity desktop home: 11,180,445 naira in four accounts with 6,628,301 left to spend, payments to check and who owes you",
              caption: "Home in the ERP prototype. The balance, then what’s left to spend."
            }
          ],
          layout: "wide"
        },
        {
          cost: "Verity can’t work this out for owners who only upload statements. They see a dash there. I chose an honest blank over a guess."
        }
      ]
    },
    {
      id: "ask-once",
      nav: "Ask only when unsure",
      title: "Read the bank, and ask only when unsure",
      blocks: [
        "Owners won’t type in every sale. Verity reads transactions from the bank and sorts them itself. When it can’t tell, it asks a question you can answer with one tap, says why it’s asking, and remembers the answer.",
        "That only works if people trust it with their account. Before connecting a bank, the screen says what Verity can and can’t do. If connecting fails, it says so and offers another way in.",
        {
          figures: [
            {
              src: `${dir}/m-check.png`,
              alt: "Check screen asking one-tap questions about payments, such as is this a sale?",
              caption: "One question per payment, with the reason under it."
            },
            {
              src: `${dir}/m-promise.png`,
              alt: "Screen before connecting GTBank listing what Verity can and cannot do with the account",
              caption: "What Verity can and can’t do, before you agree."
            },
            {
              src: `${dir}/m-fail.png`,
              alt: "Screen saying the connection didn’t work, with options to try again or upload a statement",
              caption: "When it fails, you can still upload a statement."
            }
          ],
          layout: "phones"
        },
        {
          cost: "Cash never reaches the bank, so Verity can’t see it. I added a short way to record a cash sale, which brought 11 edge cases with it."
        }
      ]
    },
    {
      id: "plain-words",
      nav: "Plain words",
      title: "If I can’t understand the label, the owner can’t",
      blocks: [
        "An early dashboard said “Receivables and payables”. I couldn’t follow it myself. It became “Who owes you” and “Money you owe”, and that became the test for every label: would a 40-year-old trader who doesn’t read well understand this? About 100 pieces of text were cut or rewritten.",
        {
          figures: [
            {
              src: `${dir}/m-owe.png`,
              alt: "Money you owe screen listing suppliers to pay, the amount for each and which are late",
              caption: "Who to pay, how much, and what’s late."
            },
            {
              src: `${dir}/m-sale.png`,
              alt: "Record a sale screen with items and a total of 44,720 naira",
              caption: "Recording a sale the bank can’t see."
            }
          ],
          layout: "phones"
        },
        { cost: "Accountants lose the terms they expect. They get their own read-only role and downloads instead." }
      ]
    },
    {
      id: "proof",
      nav: "Proof",
      title: "Every claim opens the payments behind it",
      blocks: [
        "“You spent ₦180,000 more on stock than last month” is only useful if you believe it. Tap it and you see the exact payments. In the phone app I gave that proof its own tab, so the app went from three tabs to five: Home, Changes, Coming up, Payments and Ask.",
        { cost: "Five tabs is the limit. Settings moved to the header, and the phone app has no notifications inbox." }
      ]
    },
    {
      id: "smaller-erp",
      nav: "A smaller ERP",
      title: "Half of the ERP came out",
      blocks: [
        "When Verity became an ERP, the first plan had ten modules, five roles and 32 flows. That’s software for a company with an office. I cut it to Home, Sales, Spending, Stock and Money, plus Reports and Settings, with three roles. Quotes, purchase orders and payroll left the first release.",
        {
          figures: [
            {
              src: `${dir}/d-sales.png`,
              alt: "Sales area of the Verity ERP prototype on desktop",
              caption: "Sales, one of five main areas."
            }
          ],
          layout: "wide"
        },
        "I also sent back a glossier version of the interface. Owners already use OPay, PalmPay, Moniepoint and Kuda, and looking familiar matters more here than looking new.",
        { cost: "A bigger company would outgrow it, and it’s less striking in a single screenshot." }
      ]
    },
    {
      id: "design-system",
      nav: "Design system",
      title: "Repairing the design system",
      blocks: [
        "Moving the Figma file broke 2,070 component instances. Rebuilding it was a chance to cut 56 tokens to 45, design dark mode properly and measure contrast.",
        {
          table: {
            caption: "Contrast before and after. The WCAG AA minimum for text is 4.5",
            head: ["Text", "Before", "After"],
            rows: [
              ["Main button", "3.58", "5.5"],
              ["Green links", "3.77", "5.5"],
              ["Warning text", "2.94", "6.9"],
              ["Lightest grey text", "4.39", "7.8"]
            ]
          }
        },
        "Two gaps are still open. Input outlines are below 3:1, and some buttons in Settings are 36px tall."
      ]
    },
    {
      id: "ai",
      nav: "Working with AI",
      title: "What Claude drafted, and what I changed",
      blocks: [
        {
          table: {
            caption: "Three first drafts and where they ended up",
            head: ["First draft", "My objection", "Where it ended up"],
            rows: [
              ["Three tabs, with the proof hidden", "Proof is what Verity runs on, so it can’t be hidden", "Five tabs"],
              ["A dashboard full of charts, with “Receivables and payables”", "If the designer can’t understand it, the user can’t", "Five areas, plain labels and numbers"],
              ["A rounded, glossy look", "I wanted something you’d find on Mobbin, not Dribbble", "Flat surfaces, small corners, a calmer green"]
            ]
          }
        }
      ]
    },
    {
      id: "outcome",
      nav: "Where it stands",
      title: "Where it stands",
      blocks: [
        "Verity hasn’t launched. In December I checked that every link in the ERP prototype worked, measured contrast, and reviewed it against Nielsen’s ten heuristics. That was my own review, not an outside one, and it doesn’t replace testing with owners.",
        "These would prove me right or wrong:",
        {
          list: [
            "An owner can say what a screen means within five seconds.",
            "Five owners per area finish the main tasks without help.",
            "How often owners open the payments behind a number.",
            "How many payments Verity can sort without asking.",
            "How many people who start connecting a bank finish."
          ]
        },
        "If I did it again, I’d put a rough prototype in front of owners in August, and start the ERP small instead of cutting it down."
      ]
    }
  ]
};
