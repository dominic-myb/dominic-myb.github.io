import { Header } from '@/components/sections/header';
import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Projects } from '@/components/sections/projects';
import { Skills } from '@/components/sections/skills';
import { Certificate } from '@/components/sections/certificate';
import { Contact } from '@/components/sections/contact';
import { Footer } from '@/components/sections/footer';

function App() {
  return (
    <div className="min-h-dvh overflow-x-clip bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50 selection:bg-[#D64933]/20 selection:text-[#D64933]">
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Certificate />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
