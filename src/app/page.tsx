import { Hero } from "@/components/landing/Hero";
import { Mission } from "@/components/landing/Mission";
import { Stats } from "@/components/landing/Stats";
import { Events } from "@/components/landing/Events";
import { MembersSpotlight } from "@/components/landing/MembersSpotlight";
import { MalaysiaMap } from "@/components/shared/MalaysiaMap";
import { Partners } from "@/components/landing/Partners";
import { WallOfLove } from "@/components/landing/WallOfLove";
import { FAQ } from "@/components/landing/FAQ";
import { JoinCTA } from "@/components/landing/JoinCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Mission />
      <Stats />
      <Events />
      <MembersSpotlight />
      <MalaysiaMap />
      <Partners />
      <WallOfLove />
      <FAQ />
      <JoinCTA />
    </>
  );
}
