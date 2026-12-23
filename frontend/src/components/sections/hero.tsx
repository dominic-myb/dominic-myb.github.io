import { HiOutlineArrowDown, HiOutlineArrowDownTray } from 'react-icons/hi2';
import BlurText from '@/components/ui/blurtext';
import { Button } from '@/components/ui/button';
import { PERSONAL_INFO } from '@/constants/portfolio-data';

function Hero() {
  return (
    <section
      id="hero"
      className="scroll-mt-20 sm:scroll-mt-24 relative min-h-screen w-full flex flex-col justify-center items-center text-center px-4 pt-20 pb-12 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] bg-size-[16px_16px]"
    >
      <div className="max-w-3xl w-full flex flex-col items-center gap-5 sm:gap-6">
        {/* Availability Badge */}
        {PERSONAL_INFO.availableForWork && (
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Available for new opportunities
          </div>
        )}

        {/* Intro */}
        <BlurText
          text="Hello World! I am"
          className="text-xl sm:text-2xl italic tracking-wider text-zinc-600 dark:text-zinc-400 justify-center"
          delay={250}
        />

        {/* Main Name Heading */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          {PERSONAL_INFO.name}
        </h1>

        {/* Subtitle & Tagline */}
        <div className="space-y-2 max-w-xl">
          <p className="text-xl sm:text-2xl font-medium text-zinc-800 dark:text-zinc-200">
            {PERSONAL_INFO.role}
          </p>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
            {PERSONAL_INFO.location} &bull; {PERSONAL_INFO.tagline}
          </p>
        </div>

        {/* Call to Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
          <Button
            variant="primary"
            size="md"
            onClick={() => {
              document
                .querySelector("#projects")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            View Projects
          </Button>

          <Button
            variant="secondary"
            size="md"
            onClick={() => {
              document
                .querySelector("#about")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            About & Education
          </Button>

          <a
            href={PERSONAL_INFO.cvUrl}
            download="Dominic-Esguerra-CV.pdf"
            className="inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 cursor-pointer active:scale-95 bg-transparent border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/60 px-5 py-2.5 text-sm rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D64933]"
            aria-label="Download Dominic's CV (PDF)"
          >
            <HiOutlineArrowDownTray className="w-4 h-4" aria-hidden="true" />
            Resumé
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1 text-zinc-400 dark:text-zinc-500">
        <span className="text-xs uppercase tracking-widest font-mono">
          Scroll
        </span>
        <HiOutlineArrowDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
      </div>
    </section>
  );
}

export { Hero };
