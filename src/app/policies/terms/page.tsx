import type { Metadata } from "next";
import InfoPage from "@/components/pages/InfoPage";

export const metadata: Metadata = {
  title: "Terms of sale",
  description: "Studio Ayena terms of sale, guarantees and commission conditions.",
};

export default function TermsPage() {
  return (
    <InfoPage
      eyebrow="The fine print"
      crumb="Terms of sale"
      title={
        <>
          Terms of sale,
          <span className="italic"> in plain English.</span>
        </>
      }
      intro="A demonstration storefront built for Studio Ayena. The clauses below describe how the house intends to trade; no payment is taken on this site."
      sections={[
        {
          heading: "Orders and acceptance",
          body: [
            "An order is accepted when we issue an order dossier by email. For antiques, which are necessarily one of one, acceptance is subject to a final condition check before dispatch.",
          ],
        },
        {
          heading: "Pricing",
          body: [
            "Prices are shown in Indian rupees (₹) and include GST at 18% where applicable. Cross-border duties and import taxes are prepaid by Studio Ayena for the EU, US, UAE, Singapore and the UK.",
            "Where a piece is supplied outside India, the GST and duty treatment is shown at checkout before payment.",
          ],
        },
        {
          heading: "Commissions",
          list: [
            "A 25% deposit reserves a commission and covers drawing, material sourcing and sample dispatch.",
            "Approved drawings form part of the contract; further revisions may be charged.",
            "Commissions carry a ten-year structural guarantee and a two-year finish guarantee.",
            "A 14-day cooling-off period applies before carving begins.",
          ],
        },
        {
          heading: "Antiques and condition",
          body: [
            "Antique mirrors are sold as described in the condition report, which forms part of the contract. Foxing, historic repairs, wear to gilding and small losses are material characteristics rather than defects, and are described and photographed.",
          ],
        },
        {
          heading: "Liability",
          body: [
            "Our liability is limited to the value of the goods, save for death or personal injury caused by negligence and for fraud. Nothing here affects statutory rights.",
          ],
        },
      ]}
    />
  );
}
