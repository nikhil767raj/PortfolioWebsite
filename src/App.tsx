import { About } from "./components/About";
import { BuildingNext } from "./components/BuildingNext";
import { Connect } from "./components/Connect";
import { Contact } from "./components/Contact";
import { Education } from "./components/Education";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { SectionHeading } from "./components/SectionHeading";
import { Skills } from "./components/Skills";
import { useRevealOnScroll } from "./hooks/useRevealOnScroll";

function ContactSection() {
  const { ref, visible } = useRevealOnScroll<HTMLDivElement>();

  return (
    <div ref={ref} className={`reveal py-20 ${visible ? "animate" : ""}`}>
      <SectionHeading number="07" title="Contact" />
      <div className="grid gap-8 md:grid-cols-2">
        <Contact />
        <Connect />
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-white text-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
      <Navbar />
      <div className="container mx-auto max-w-5xl divide-y divide-zinc-200 px-6 pt-16 dark:divide-zinc-800">
        <Header />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Projects />
        <BuildingNext />
        <ContactSection />
      </div>
      <div className="container mx-auto max-w-5xl px-6">
        <Footer />
      </div>
    </div>
  );
}

export default App;
