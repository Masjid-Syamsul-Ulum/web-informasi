import { Closing } from "./_components/Closing";
import { Hero } from "./_components/Hero";
import { Institutions } from "./_components/Institutions";
import { Kajian } from "./_components/Kajian";
import { Origin } from "./_components/Origin";
import { Rooms } from "./_components/Rooms";
import { SceneFocus } from "./_components/SceneFocus";
import "./home.css";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Institutions />
      <Origin />
      <Rooms />
      <Kajian />
      <Closing />
      <SceneFocus />
    </>
  );
}
