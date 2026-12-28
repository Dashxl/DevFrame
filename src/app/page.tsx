import { LogoIntro } from "@/components/sections/LogoIntro";
import { Navbar } from "@/components/sections/Navbar";
import { ElevatorRide } from "@/components/sections/ElevatorRide";
import { Antoja } from "@/components/sections/Antoja";
import { AntojaWeb } from "@/components/sections/AntojaWeb";
import { Civix } from "@/components/sections/Civix";
import { Cipher } from "@/components/sections/Cipher";
import { Experience } from "@/components/sections/Experience";
import { Tools } from "@/components/sections/Tools";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <LogoIntro />
      <Navbar />
      <ElevatorRide />
      <Antoja />
      <AntojaWeb />
      <Civix />
      <Cipher />
      <Experience />
      <Tools />
      <Contact />
    </>
  );
}
