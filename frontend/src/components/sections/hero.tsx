import { useRef } from 'react';
import { HiOutlineArrowDown, HiOutlineArrowDownTray } from 'react-icons/hi2';
import { HeroMagnifierCursor } from '@/components/sections/hero-magnifier-cursor';
import BlurText from '@/components/ui/blurtext';
import { Button } from '@/components/ui/button';
import { PERSONAL_INFO, SECTION_IDS } from '@/constants/portfolio-data';
import { useFinePointer } from '@/hooks/use-fine-pointer';
import { cn } from '@/lib/utils/cn';

const HERO_INTRO_TEXT = 'Hello World! I am';
const HERO_INTRO_WORDS = HERO_INTRO_TEXT.split(' ');

const HERO_SURFACE_CLASSES =
  'flex flex-col justify-center items-center text-center px-4 pt-20 pb-12 bg-zinc-50 dark:bg-zinc-950 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] bg-size-[16px_16px]';

const RESUME_LINK_CLASSES =
  'inline-flex items-center justify-center gap-2 font-medium max-md:min-h-11 pointer-coarse:min-h-11 touch-manipulation transition-all duration-200 cursor-pointer active:scale-95 bg-transparent border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/60 px-5 py-2.5 text-sm rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D64933]';

interface HeroContentProps {
  isMirrored?: boolean;
  onViewProjects?: () => void;
}

function HeroContent({
  isMirrored = false,
  onViewProjects,
}: HeroContentProps): React.JSX.Element {
  return (
    <>
      <div className="max-w-3xl w-full flex flex-col items-center gap-5 sm:gap-6">
        {PERSONAL_INFO.availableForWork && (
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            Available for new opportunities
          </div>
        )}

        {isMirrored ? (
          <p className="blur-text text-xl sm:text-2xl italic tracking-wider text-zinc-600 dark:text-zinc-400 justify-center flex flex-wrap">
            {HERO_INTRO_WORDS.map((word, index) => (
              <span key={word} className="inline-block">
                {word}
                {index < HERO_INTRO_WORDS.length - 1 && '\u00A0'}
              </span>
            ))}
          </p>
        ) : (
          <BlurText
            text={HERO_INTRO_TEXT}
            className="text-xl sm:text-2xl italic tracking-wider text-zinc-600 dark:text-zinc-400 justify-center"
            delay={250}
          />
        )}

        {isMirrored ? (
          <p className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            {PERSONAL_INFO.name}
          </p>
        ) : (
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            {PERSONAL_INFO.name}
          </h1>
        )}

        <div className="space-y-2 max-w-xl">
          <p className="text-xl sm:text-2xl font-medium text-zinc-800 dark:text-zinc-200">
            {PERSONAL_INFO.role}
          </p>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
            {PERSONAL_INFO.location} &bull; {PERSONAL_INFO.tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
          <Button
            variant="primary"
            size="md"
            tabIndex={isMirrored ? -1 : undefined}
            onClick={isMirrored ? undefined : onViewProjects}
          >
            View Projects
          </Button>

          {isMirrored ? (
            <span className={RESUME_LINK_CLASSES}>
              <HiOutlineArrowDownTray className="w-4 h-4" aria-hidden="true" />
              Resumé
            </span>
          ) : (
            <a
              href={PERSONAL_INFO.resumeUrl}
              download={PERSONAL_INFO.resumeFileName}
              className={RESUME_LINK_CLASSES}
              aria-label={`Download ${PERSONAL_INFO.firstName}'s Resumé (PDF)`}
            >
              <HiOutlineArrowDownTray className="w-4 h-4" aria-hidden="true" />
              Resumé
            </a>
          )}
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1 text-zinc-400 dark:text-zinc-500">
        <span className="text-xs uppercase tracking-widest font-mono">
          Scroll
        </span>
        <HiOutlineArrowDown
          className="w-4 h-4 animate-bounce"
          aria-hidden="true"
        />
      </div>
    </>
  );
}

function Hero(): React.JSX.Element {
  const sectionRef = useRef<HTMLElement>(null);
  const isFinePointer = useFinePointer();

  const handleViewProjects = () => {
    document
      .querySelector(`#${SECTION_IDS.projects}`)
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id={SECTION_IDS.hero}
      className={cn(
        'scroll-mt-20 sm:scroll-mt-24 relative min-h-screen w-full overflow-hidden',
        HERO_SURFACE_CLASSES,
        isFinePointer && 'hero-custom-cursor',
      )}
    >
      <HeroContent onViewProjects={handleViewProjects} />

      {isFinePointer && (
        <HeroMagnifierCursor
          sectionRef={sectionRef}
          surfaceClassName={HERO_SURFACE_CLASSES}
        >
          <HeroContent isMirrored />
        </HeroMagnifierCursor>
      )}
    </section>
  );
}

export { Hero };
