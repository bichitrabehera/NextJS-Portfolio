"use client";
import Hero from "@/components/sections/Hero";
import Featured from "@/components/sections/Featured";
import Skills from "@/components/sections/Skills";
import Footer from "@/components/layout/Footer";
import Github from "@/components/sections/Github";
import Highlights from "@/components/sections/Highlights";
import Exp from "@/components/sections/Exp";
import Snowfall from "react-snowfall";
import Navbar from "@/components/layout/Navbar";
import Socials from "@/components/sections/Socials";

export default function Page() {
  return (
    <>
      <div className="text-foreground selection:text-foreground mx-auto max-w-xl px-6 leading-7 selection:bg-blue-500/50">
        <Navbar />
        <Hero />
        <Socials />
        <Github />
        <Exp />
        <Featured />
        <Skills />
        <Highlights />
      </div>
      <Footer />
    </>
  );
}
