import { Footer, Navbar } from "@/components/";
import { About } from "@/features/about/about";
import { Contact } from "@/features/contact/";
import { Experience } from "@/features/experience/";
import { Hero } from "@/features/hero/";
import { FeaturedProjects } from "@/features/projects/";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <div id="home">
          <Hero />
        </div>
        <FeaturedProjects />
        <About />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
