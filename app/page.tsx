import { SceneLoader } from "@/components/three/SceneLoader";
import { Demo } from "@/components/sections/Demo";
import { Faq } from "@/components/sections/Faq";
import { Features } from "@/components/sections/Features";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Nav } from "@/components/sections/Nav";
import { Pricing } from "@/components/sections/Pricing";
import { Problem } from "@/components/sections/Problem";
import { RouteBoard } from "@/components/sections/RouteBoard";
import { Testimonials } from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <>
      <Nav />
      <SceneLoader />
      <main className="overflow-x-clip">
        {/* The live 3D only runs while this block is near the screen. */}
        <div data-scene-zone>
          <Hero />
          <RouteBoard />
          <Problem />
          <Features />
        </div>
        <Demo />
        <Pricing />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
