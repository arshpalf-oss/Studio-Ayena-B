import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Ticker from "@/components/home/Ticker";
import Manifesto from "@/components/home/Manifesto";
import CollectionHouses from "@/components/home/CollectionHouses";
import FeaturedEdit from "@/components/home/FeaturedEdit";
import { ServiceStrip, Spotlight } from "@/components/home/Spotlight";
import AtelierTeaser from "@/components/home/AtelierTeaser";
import CraftProcess from "@/components/home/CraftProcess";
import Testimonials from "@/components/home/Testimonials";
import JournalTeaser from "@/components/home/JournalTeaser";

export const metadata: Metadata = {
  title: "Studio Ayena — Mirrors, antique and bespoke",
  description:
    "Authenticated period mirrors, sculptural contemporary forms and wholly bespoke commissions — carved, gilded and silvered by hand in London and Paris.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Ticker />
      <Manifesto />
      <CollectionHouses />
      <FeaturedEdit />
      <Spotlight />
      <AtelierTeaser />
      <CraftProcess />
      <Testimonials />
      <JournalTeaser />
      <ServiceStrip />
    </>
  );
}
