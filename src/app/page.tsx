import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { ChatWidget } from "@/components/chat/chat-widget";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Projects } from "@/components/sections/projects";
import { Brands } from "@/components/sections/brands";
import { WhyUs } from "@/components/sections/why-us";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Process } from "@/components/sections/process";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { RevealProvider } from "@/components/ui/reveal-provider";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <About />
        <Services />
        <Process />
        <Projects />
        <Brands />
        <WhyUs />
        <CtaBanner />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <ChatWidget />
      <RevealProvider />
    </>
  );
}
