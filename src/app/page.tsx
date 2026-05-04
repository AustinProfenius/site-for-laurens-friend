import { HomeHero } from "@/components/sections/HomeHero";
import { HomeCurrently } from "@/components/sections/HomeCurrently";
import { HomeDrivers } from "@/components/sections/HomeDrivers";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeCurrently />
      <HomeDrivers />
    </>
  );
}
