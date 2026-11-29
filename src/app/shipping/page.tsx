import type { Metadata } from "next";
import InfoPage from "@/components/pages/InfoPage";

export const metadata: Metadata = {
  title: "Delivery & returns",
  description:
    "White-glove delivery, insured transit, installation and 30-day returns on Studio Ayena mirrors.",
};

export default function ShippingPage() {
  return (
    <InfoPage
      eyebrow="Practicalities"
      crumb="Delivery & returns"
      title={
        <>
          Delivered by people
          <span className="italic"> who hang mirrors.</span>
        </>
      }
      intro="A mirror is the least forgiving object to ship. Every piece travels crated in ply, insured to full value, and is installed by our own fitters wherever we deliver."
      aside={{
        title: "The short version",
        body: "Complimentary white-glove install above ₹2,50,000. Insured to full value. 30-day returns on stock pieces; commissions are non-returnable once carving begins.",
        href: "/shop",
        cta: "Browse the vault",
      }}
      sections={[
        {
          heading: "White-glove delivery & installation",
          body: [
            "Two fitters deliver, unpack, survey the wall, install the anchors, hang and level the piece, then remove every scrap of packaging. Allow 45–90 minutes.",
            "Complimentary on orders above ₹2,50,000 within mainland UK, France, Belgium, the Netherlands and Germany. ₹9,500 elsewhere in those territories.",
          ],
          list: [
            "Level checked against the cornice, not the floor",
            "Anchors matched to your wall construction",
            "Full-condition photographs taken on arrival",
            "Packaging removed and recycled in the same visit",
          ],
        },
        {
          heading: "Insured courier",
          body: [
            "For smaller pieces, or where you prefer to hang it yourself, we ship crated by insured courier with a fixing kit matched to your wall type. ₹4,500, 3–5 working days.",
          ],
        },
        {
          heading: "International",
          body: [
            "We ship to 38 countries. Crated sea freight for monumental pieces (4–8 weeks), air freight for smaller works (7–10 days). Duties and taxes are prepaid by Studio Ayena for the EU, US, UAE, Switzerland and Singapore.",
            "For destinations outside that list, the concierge will quote duties and brokerage before you commit — all quotes in ₹ INR.",
          ],
        },
        {
          heading: "Returns",
          list: [
            "Stock pieces: 30 days from delivery, in original condition, collection arranged by us.",
            "Bespoke commissions: a 14-day cooling-off period before carving begins. After that, the piece is non-returnable but fully guaranteed.",
            "Faults in transit: we replace or restore at our cost. Nothing is ever charged for damage that happened in our care.",
          ],
        },
        {
          heading: "Lead times",
          list: [
            "In the vault: 5–10 working days",
            "Made to order: 3–8 weeks depending on finish",
            "Full commissions: 10–12 weeks from approved drawing",
          ],
        },
      ]}
    />
  );
}
