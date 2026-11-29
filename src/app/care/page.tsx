import type { Metadata } from "next";
import InfoPage from "@/components/pages/InfoPage";

export const metadata: Metadata = {
  title: "Care & installation",
  description:
    "How to clean gilded frames, care for antique plate, and choose the right fixing for plaster, brick and stud walls.",
};

export default function CarePage() {
  return (
    <InfoPage
      eyebrow="Aftercare"
      crumb="Care & installation"
      title={
        <>
          Care for gilding
          <span className="italic"> without ruining it.</span>
        </>
      }
      intro="Most damage to gold leaf is caused by well-meaning cleaning. This is the routine we recommend to every client — five minutes, twice a year, no sprays."
      aside={{
        title: "The care kit",
        body: "Chamois, a goat-hair brush and a tin of our gilding wax. Add it to any order from the cart, or ask the concierge.",
        href: "/contact",
        cta: "Request a kit",
      }}
      sections={[
        {
          heading: "Weekly, in ten seconds",
          body: [
            "Dust is the enemy; water is the assassin. Gilding sits on a gesso ground that lifts the moment it is wiped with a damp cloth — taking the leaf with it.",
          ],
          list: [
            "Use a dry goat-hair brush, working with the direction of the carving",
            "Hold a vacuum nozzle well away from the surface; never touch it to the frame",
            "On glass, apply pH-neutral cleaner to a lint-free cloth, never to the plate",
            "Keep fluids away from the frame edge, where they wick under the rebate",
          ],
        },
        {
          heading: "Twice a year",
          list: [
            "Check the fixings and the safety cable; plaster walls move",
            "Turn an antique plate very slightly, if the frame allows, to even its exposure",
            "Wax unlacquered brass with our gilding wax to slow the patina where you don't want it",
          ],
        },
        {
          heading: "What not to do",
          list: [
            "Never use glass spray near the frame",
            "Never re-gild a foxed antique to 'brighten it' — you will remove the value and the history",
            "Never hang over a radiator, a working fireplace or a steamy bathroom",
            "Avoid direct southern sun; it accelerates plate deterioration",
          ],
        },
        {
          heading: "Installation by wall type",
          body: [
            "Every piece ships with a fixing kit. This guide is a starting point; our fitters always survey before drilling.",
          ],
          list: [
            "Solid masonry or brick: shield anchors, minimum 8 mm, 60 mm embedment",
            "Plasterboard over studs: locate studs, use two structural fixings and a safety cable",
            "Lath and plaster (pre-1930): resin anchors or a French cleat bolted into studs; never rely on plaster alone",
            "Any wall above 60 kg: our fitters install — do not attempt it yourself",
          ],
        },
      ]}
    />
  );
}
