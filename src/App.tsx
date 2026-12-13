import { DemoBar } from "./components/DemoBar";
import { Header } from "./components/Header";
import { Hero } from "./sections/Hero";
import { Services } from "./sections/Services";
import { About } from "./sections/About";
import { Principles } from "./sections/Principles";
import { Projects } from "./sections/Projects";
import { Offices } from "./sections/Offices";
import { Contact } from "./sections/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <>
      <DemoBar />
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Principles />
        <Projects />
        <Offices />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
