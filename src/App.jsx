import Cursor from "./components/Cursor";
import Header from "./components/Header";
import Hero from "./components/Hero";
import SkillMarquee from "./components/SkillMarquee";
import WorkGrid from "./components/WorkGrid";
import About from "./components/About";
import CertEducation from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-white font-sans ">
      <Cursor />
      <Header />
      <Hero />
      <SkillMarquee />
      <WorkGrid />
      <About />
      <CertEducation />
      <Contact />
      <Footer />
    </div>
  );
}
