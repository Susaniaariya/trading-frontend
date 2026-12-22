import React from "react";
import Education from "./Education";
import Awards from "./Awards";
import Hero from "./Hero";
import Pricing from "./Pricing";
import Stats from "./Stats";
import OpenAccount from "../OpenAccount";
import "./HomePage.css";

function HomePage() {
  return (
    <main className="sangini-home">
      <Hero />
      <Awards />
      <Stats />
      <Pricing />
      <Education />
      <OpenAccount />
    </main>
  );
}

export default HomePage;
