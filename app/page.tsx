import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Metrics from "@/components/Metrics";
import Projects from "@/components/Projects";
import OtherInitiatives from "@/components/OtherInitiatives";
import StackTerminal from "@/components/StackTerminal";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Metrics />
        <Projects />
        <OtherInitiatives />
        <StackTerminal />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
