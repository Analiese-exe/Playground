import type { CaseStudy } from "@/types/portfolio";

const dir = "/kora project desc. images";

export const aegis: CaseStudy = {
  slug: "aegis",
  name: "Aegis",
  helps: "buy property safely",
  headline: "Buying property in Nigeria without handing your money to a stranger",
  intro:
    "Aegis is a mobile app for finding, reserving and paying for property. The deposit sits in escrow while the property is inspected and its documents are checked.",
  card: [
    { label: "For", value: "People buying and selling property in Nigeria" },
    { label: "Product", value: "Mobile app, real estate and escrow" },
    { label: "I did", value: "Product design, from search to disputes" }
  ],
  facts: [
    { label: "Role", value: "Product design: flows, interface and interface writing" },
    { label: "Platform", value: "Mobile app" },
    { label: "Covers", value: "Search, offers, reservation, identity checks, payment, tracking and disputes" }
  ],
  brief: [
    {
      label: "Problem",
      value: "Fake agents, land-grabbing omonile and unclear ownership make a large payment to a stranger risky."
    },
    {
      label: "What I did",
      value: "Designed the whole purchase around escrow, so the seller can’t touch the money until the checks are done."
    },
    {
      label: "Result",
      value: "An end-to-end mobile design covering the purchase and what happens when it goes wrong."
    }
  ],
  cover: {
    kind: "photo",
    src: "/project cover images/kora.png",
    alt: "Aegis property search on a phone, standing among orange and white architectural shapes"
  },
  external: {
    href: "https://www.behance.net/gallery/244006509/Aegis-Real-Estate-Escrow-UX-Case-Study?platform=direct",
    label: "Read the longer version on Behance"
  },
  sections: [
    {
      id: "before-you-pay",
      nav: "Before you pay",
      title: "Show the whole path before asking for money",
      blocks: [
        "Paying a deposit is the most worrying moment in the app. Before it, Aegis shows a legal roadmap for that property: a named compliance officer you can call, and every check in order. The button says “I understand, proceed to payment”.",
        "After paying, the same timeline comes back with live statuses, a contract ID and a receipt. What you were promised and what is happening are in one format.",
        {
          figures: [
            {
              src: `${dir}/Escrow, Payments & Trust System/Frame 2147223368.png`,
              alt: "Two Aegis screens: the legal roadmap before payment, and the funds secured screen with the same timeline after payment",
              caption: "Before payment and after. The same steps, now with progress."
            }
          ],
          layout: "wide"
        }
      ]
    },
    {
      id: "when-it-goes-wrong",
      nav: "When it goes wrong",
      title: "Design the bad day as carefully as the good one",
      blocks: [
        "A buyer can report a problem, pick a category such as suspected fraud, and attach evidence. The reservation is then frozen, and the screen answers the first thing they’ll want to know: the seller cannot touch the money.",
        "Cancelling is separate and harder to do by accident. It explains that the property goes back to other buyers, then asks you to choose between keeping the reservation and a refund.",
        {
          figures: [
            {
              src: `${dir}/Dispute Resolution & Safety Features/Frame 2147223370.png`,
              alt: "Report problem form with a title, a category set to suspected fraud, a description and a place to attach evidence",
              caption: "Reporting a problem."
            },
            {
              src: `${dir}/Dispute Resolution & Safety Features/Frame 2147223369.png`,
              alt: "Reservation frozen screen, and a final confirmation with Keep reservation and Cancel and refund",
              caption: "The money is frozen, and cancelling takes a second decision."
            }
          ],
          layout: "pair"
        }
      ]
    },
    {
      id: "finding-a-home",
      nav: "Finding a home",
      title: "Check the property and the agent before you travel",
      blocks: [
        "Buyers can search by list or map, look around in photos or 3D, and message or call a verified agent. The two next steps, requesting a tour and reserving, stay on screen the whole time.",
        {
          figures: [
            {
              src: `${dir}/End-to-End User Flow Design/Frame 2147223365.png`,
              alt: "Aegis home screen with best offers, and the same search shown on a map of Lagos",
              caption: "Search as a list or on a map."
            },
            {
              src: `${dir}/End-to-End User Flow Design/Frame 2147223366.png`,
              alt: "Property page with photos, price and a verified agent, beside a 3D view of the living room",
              caption: "Photos, a 3D view and a verified agent."
            }
          ],
          layout: "pair"
        }
      ]
    }
  ]
};
