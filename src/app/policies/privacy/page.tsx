import type { Metadata } from "next";
import InfoPage from "@/components/pages/InfoPage";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Studio Ayena handles your data.",
};

export default function PrivacyPage() {
  return (
    <InfoPage
      eyebrow="Privacy"
      crumb="Privacy"
      title={
        <>
          Your data is not
          <span className="italic"> for sale.</span>
        </>
      }
      intro="This demonstration storefront keeps your cart in your own browser. Nothing is transmitted to a server, and no analytics are collected."
      sections={[
        {
          heading: "What this demo stores",
          list: [
            "Your cart and gift note are saved in localStorage on your device only.",
            "No account, payment or personal data is transmitted or retained.",
            "Checkout is simulated: entering a card number does not send it anywhere.",
          ],
        },
        {
          heading: "How the real house would operate",
          list: [
            "Order data retained for seven years, as required by UK company law",
            "No selling or renting of client data, ever",
            "Marketing only with explicit consent, unsubscribable in one click",
            "Photography of client interiors used only with written permission",
          ],
        },
        {
          heading: "Cookies",
          body: [
            "No tracking or advertising cookies are set. Your browser storage holds only the cart contents and gift note, which you can clear at any time.",
          ],
        },
        {
          heading: "Your rights",
          body: [
            "Under UK GDPR you may request a copy of your data, ask for correction or deletion, or object to processing. Write to privacy@studioayena.com and you will receive a reply within 30 days.",
          ],
        },
      ]}
    />
  );
}
