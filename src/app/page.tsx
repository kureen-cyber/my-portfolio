import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <FadeIn immediate>
          <Hero />
        </FadeIn>
        <FadeIn>
          <About />
        </FadeIn>
        <Projects />
        <FadeIn>
          <Contact />
        </FadeIn>
      </main>
      <FadeIn>
        <Footer />
      </FadeIn>
    </>
  );
}
