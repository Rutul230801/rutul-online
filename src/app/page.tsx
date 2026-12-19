import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Expertise } from "@/components/Expertise";
import { Experience } from "@/components/Experience";
import { Process } from "@/components/Process";
import { Writing } from "@/components/Writing";
import { Testimonials } from "@/components/Testimonials";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { buildStructuredData } from "@/lib/structuredData";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Expertise />
        <Experience />
        <Process />
        <Writing />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildStructuredData()) }} />
    </>
  );
}
