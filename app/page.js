import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Affiliations from "@/components/Affiliations";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Writing from "@/components/Writing";
import Stack from "@/components/Stack";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div id="top">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-on-ink"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Affiliations />
        <Experience />
        <Projects />
        <Writing />
        <Stack />
        <About />
      </main>
      <Footer />
    </div>
  );
}
