import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { SoftwareTools } from "@/components/SoftwareTools";
import { PortfolioServices } from "@/components/PortfolioServices";
import { EducationLanguages } from "@/components/EducationLanguages";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <SoftwareTools />
        <PortfolioServices />
        <EducationLanguages />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
