import type { CaseStudy } from "@/types/portfolio";

const dir = "/Mirar descp images";

export const mirar: CaseStudy = {
  slug: "mirar",
  name: "Mirar",
  helps: "pay bills on time",
  headline: "One number that tells you what you need today",
  intro:
    "Mirar is a bill tracking app. Instead of leading with your balance, it leads with the minimum you need today to cover what’s due.",
  card: [
    { label: "For", value: "People juggling bills across several accounts" },
    { label: "Product", value: "Mobile app, personal finance" },
    { label: "I did", value: "Interface design, logo and brand" }
  ],
  facts: [
    { label: "Role", value: "Product design and branding" },
    { label: "Client", value: "Charles Grant, who hired me to design the interface" },
    { label: "Platform", value: "Mobile app, light and dark" }
  ],
  brief: [
    {
      label: "Problem",
      value: "Bills come out of different accounts on different days. A healthy total can still hide an account that will come up short."
    },
    {
      label: "What I did",
      value: "Led with the minimum required today, then tied each bill to the account that pays it."
    },
    {
      label: "Result",
      value: "A full app design in light and dark, with a logo and brand. The client’s words are below."
    }
  ],
  cover: {
    kind: "photo",
    src: "/project cover images/mirar.png",
    alt: "Two phones showing the Mirar home screen in light and dark, each with a minimum of 210.50 pounds required today"
  },
  testimonial: {
    author: "Charles Grant",
    role: "Vice President, JP Morgan Chase",
    quote:
      "I hired Analiese to design the UI for a personal app, and she was brilliant. Her work is genuinely creative, the kind that makes you feel like this is where design is heading. Beyond the work itself, she was reliable, proactive, and always kept me in the loop. That combination is rare. I highly recommend her."
  },
  external: {
    href: "https://www.behance.net/gallery/246269121/Mirar-Bill-Tracking-App?platform=direct",
    label: "See more screens on Behance"
  },
  sections: [
    {
      id: "today",
      nav: "Minimum required today",
      title: "Lead with what’s needed today",
      blocks: [
        "The home screen opens on “Minimum required today”. Below it are the four things people do most, then the next bills in order. When nothing is due, the same screen says so and offers to add a bill.",
        {
          figures: [
            {
              src: `${dir}/Home/home page light mode.png`,
              alt: "Mirar home screen with 210.50 pounds required today and upcoming bills, beside the empty version with no bills",
              caption: "Home with bills due, and with none."
            },
            {
              src: `${dir}/Home/home page dark mode.png`,
              alt: "The same two Mirar home screens in dark mode",
              caption: "The same screens in dark mode."
            }
          ],
          layout: "pair"
        }
      ]
    },
    {
      id: "shortfalls",
      nav: "Alerts",
      title: "An alert should carry its own fix",
      blocks: [
        "“Your Netflix bill needs £18.50 more in Chase Bank by March 18.” The alert names the bill, the account, the amount and the date, and the button under it adds the funds.",
        {
          figures: [
            {
              src: `${dir}/Notifications/notifications page light mode.png`,
              alt: "Mirar notifications list, and a detail page for a Netflix bill that is short with an Add funds to account button",
              caption: "From the list to the fix in one tap."
            }
          ],
          layout: "wide"
        }
      ]
    },
    {
      id: "bills",
      nav: "Bills and accounts",
      title: "Every bill knows which account pays it",
      blocks: [
        "Each bill shows its account, that account’s balance and how often it repeats. You can set money aside for it early or mark it as paid. Accounts work the other way round: open one to see the bills it has to cover and how much it needs.",
        {
          figures: [
            {
              src: `${dir}/Bill and bill details/bills page light mode.png`,
              alt: "Three Mirar screens: adding a bill, the list of bills, and one bill with its account and history",
              caption: "Adding a bill, the list, and one bill in detail."
            },
            {
              src: `${dir}/Accounts/account and account details  light mode.png`,
              alt: "Mirar accounts list, and one account with its assigned bills",
              caption: "Accounts, and the bills each one has to cover."
            }
          ],
          layout: "wide"
        }
      ]
    },
    {
      id: "brand",
      nav: "Brand",
      title: "A brand that says one thing",
      blocks: [
        "I also designed the logo and identity. The line “Know what’s coming” is the product in three words, and the blue in the app runs through all of it.",
        {
          figures: [
            {
              src: `${dir}/Brand & Presentation/Frame 2147223340.png`,
              alt: "Mirar logo on a tote bag, water bottles and a card in a jeans pocket",
              caption: "The logo in use, shown on mockups."
            }
          ],
          layout: "wide"
        }
      ]
    }
  ]
};
