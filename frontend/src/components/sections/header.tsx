import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { HiOutlineBars3, HiOutlineXMark } from 'react-icons/hi2';
import {
  NAV_ITEMS,
  PERSONAL_INFO,
  SECTION_IDS,
  type SectionId,
} from '@/constants/portfolio-data';
import { useActiveSection } from '@/hooks/use-active-section';
import { cn } from '@/lib/utils/cn';

type GlideDirection = 'left' | 'right' | 'none';

interface PillState {
  sectionId: SectionId;
  left: number;
  right: number;
  direction: GlideDirection;
}

const NAV_SECTION_IDS = NAV_ITEMS.map((item) => item.id);

const LEADING_EDGE_TRANSITION = {
  type: 'spring',
  stiffness: 430,
  damping: 34,
  mass: 0.7,
} as const;

const TRAILING_EDGE_TRANSITION = {
  type: 'spring',
  stiffness: 240,
  damping: 26,
  mass: 0.95,
  delay: 0.065,
} as const;

const PILL_APPEAR_TRANSITION = {
  duration: 0.18,
  ease: 'easeOut',
} as const;

const REDUCED_MOTION_TRANSITION = {
  duration: 0,
} as const;

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pillState, setPillState] = useState<PillState | null>(null);
  const navContainerRef = useRef<HTMLDivElement>(null);
  const navItemRefs = useRef<Map<SectionId, HTMLAnchorElement>>(new Map());
  const prefersReducedMotion = useReducedMotion();
  const { activeSection, selectSection } = useActiveSection({
    sectionIds: NAV_SECTION_IDS,
    resetSectionId: SECTION_IDS.hero,
  });

  const setNavItemRef = useCallback(
    (id: SectionId, element: HTMLAnchorElement | null) => {
      if (element) {
        navItemRefs.current.set(id, element);
      } else {
        navItemRefs.current.delete(id);
      }
    },
    [],
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    mediaQuery.addEventListener('change', handleMediaChange);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      mediaQuery.removeEventListener('change', handleMediaChange);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    let cancelled = false;

    const measurePill = () => {
      if (cancelled) {
        return;
      }
      if (!activeSection) {
        setPillState(null);
        return;
      }
      const containerEl = navContainerRef.current;
      const itemEl = navItemRefs.current.get(activeSection);
      if (!containerEl || !itemEl) {
        setPillState(null);
        return;
      }
      const containerRect = containerEl.getBoundingClientRect();
      const itemRect = itemEl.getBoundingClientRect();
      if (itemRect.width === 0) {
        setPillState(null);
        return;
      }
      const nextLeft = itemRect.left - containerRect.left;
      const nextRight = containerRect.right - itemRect.right;
      setPillState((prev) => {
        if (
          prev !== null &&
          prev.sectionId === activeSection &&
          Math.abs(prev.left - nextLeft) <= 0.5 &&
          Math.abs(prev.right - nextRight) <= 0.5
        ) {
          return prev;
        }
        let direction: GlideDirection = 'none';
        if (prev !== null && prev.sectionId !== activeSection) {
          const prevIndex = NAV_SECTION_IDS.indexOf(prev.sectionId);
          const nextIndex = NAV_SECTION_IDS.indexOf(activeSection);
          if (nextIndex > prevIndex) {
            direction = 'right';
          } else if (nextIndex < prevIndex) {
            direction = 'left';
          }
        }
        return {
          sectionId: activeSection,
          left: nextLeft,
          right: nextRight,
          direction,
        };
      });
    };

    const frameId = window.requestAnimationFrame(measurePill);

    let resizeObserver: ResizeObserver | null = null;
    if (navContainerRef.current) {
      resizeObserver = new ResizeObserver(() => {
        measurePill();
      });
      resizeObserver.observe(navContainerRef.current);
    }

    document.fonts?.ready.then(() => {
      if (!cancelled) {
        measurePill();
      }
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
    };
  }, [activeSection]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: SectionId,
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    selectSection(sectionId === SECTION_IDS.hero ? null : sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  const pillTransition = prefersReducedMotion
    ? REDUCED_MOTION_TRANSITION
    : {
        left:
          pillState?.direction === 'right'
            ? TRAILING_EDGE_TRANSITION
            : LEADING_EDGE_TRANSITION,
        right:
          pillState?.direction === 'left'
            ? TRAILING_EDGE_TRANSITION
            : LEADING_EDGE_TRANSITION,
        opacity: PILL_APPEAR_TRANSITION,
        scale: PILL_APPEAR_TRANSITION,
      };

  return (
    <header className="fixed top-4 sm:top-6 left-0 right-0 z-50 flex justify-center px-4">
      <nav
        aria-label="Main Navigation"
        className={cn(
          'flex h-14 sm:h-16 w-full max-w-5xl items-center justify-between gap-2 lg:gap-4 rounded-full pl-4 pr-2 sm:px-5 lg:px-6 transition-all duration-300',
          'bg-white/80 backdrop-blur-md border border-black/10 shadow-lg shadow-black/5',
          'dark:bg-zinc-900/70 dark:backdrop-blur-md dark:border-white/10 dark:shadow-2xl dark:shadow-black/40',
          scrolled && 'shadow-xl border-black/15 dark:border-white/15',
        )}
      >
        <a
          href={`#${SECTION_IDS.hero}`}
          onClick={(e) => handleNavClick(e, SECTION_IDS.hero)}
          className="inline-flex items-center whitespace-nowrap shrink-0 min-h-11 touch-manipulation group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D64933] rounded-full px-1"
        >
          <span className="font-bold tracking-tight text-base lg:text-lg text-zinc-900 dark:text-zinc-100 group-hover:text-zinc-600 dark:group-hover:text-white transition-colors duration-200">
            {PERSONAL_INFO.name}
            <span className="inline-block leading-none text-[#D64933] origin-[0%_82%] motion-safe:transition-transform duration-200 motion-safe:group-hover:scale-150">
              .
            </span>
          </span>
        </a>

        <div
          ref={navContainerRef}
          className="relative hidden md:flex items-center"
        >
          <AnimatePresence>
            {activeSection !== null && pillState !== null && (
              <motion.span
                key="active-nav-pill"
                aria-hidden="true"
                initial={{
                  opacity: 0,
                  scale: 0.92,
                  left: pillState.left,
                  right: pillState.right,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  left: pillState.left,
                  right: pillState.right,
                }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={pillTransition}
                className="pointer-events-none absolute inset-y-0 rounded-full bg-zinc-900/10 dark:bg-white/12 ring-1 ring-inset ring-black/8 dark:ring-white/12 shadow-xs"
              />
            )}
          </AnimatePresence>

          <ul className="flex items-center gap-0.5 lg:gap-1 pointer-coarse:gap-1 lg:pointer-coarse:gap-1.5 text-sm font-medium">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="flex">
                  <a
                    ref={(el) => setNavItemRef(item.id, el)}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'relative z-10 inline-flex items-center whitespace-nowrap rounded-full px-2.5 lg:px-3.5 py-1.5 pointer-coarse:min-h-11 pointer-coarse:min-w-11 pointer-coarse:justify-center touch-manipulation transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D64933]',
                      isActive
                        ? 'text-zinc-950 dark:text-white'
                        : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white',
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href={`#${SECTION_IDS.contact}`}
            onClick={(e) => handleNavClick(e, SECTION_IDS.contact)}
            className="relative hidden sm:inline-flex items-center justify-center whitespace-nowrap touch-manipulation max-md:after:content-[''] max-md:after:absolute max-md:after:-inset-y-1.5 max-md:after:inset-x-0 pointer-coarse:after:content-[''] pointer-coarse:after:absolute pointer-coarse:after:-inset-y-1.5 pointer-coarse:after:inset-x-0 bg-[#D64933] hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider sm:px-4 lg:px-5 py-2 sm:py-2.5 rounded-full transition-all duration-200 active:scale-95 shadow-md shadow-red-900/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D64933]"
          >
            Let's Talk
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center min-w-11 min-h-11 rounded-full text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 active:bg-zinc-200/80 dark:active:bg-zinc-700/80 touch-manipulation transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D64933]"
          >
            {mobileMenuOpen ? (
              <HiOutlineXMark className="w-5 h-5" aria-hidden="true" />
            ) : (
              <HiOutlineBars3 className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden absolute top-18 sm:top-20 left-4 right-4 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xl p-3 sm:p-4 max-h-[calc(100dvh-6rem)] sm:max-h-[calc(100dvh-7rem)] overflow-y-auto transition-all">
          <ul className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'flex items-center min-h-12 px-4 py-3 text-base font-medium rounded-xl transition-colors touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D64933]',
                      isActive
                        ? 'bg-zinc-900/10 dark:bg-white/12 text-zinc-950 dark:text-white'
                        : 'text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 active:bg-zinc-200/70 dark:active:bg-zinc-700/70',
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="sm:hidden mt-3 pt-3 border-t border-zinc-200/80 dark:border-zinc-800/80">
            <a
              href={`#${SECTION_IDS.contact}`}
              onClick={(e) => handleNavClick(e, SECTION_IDS.contact)}
              className="flex items-center justify-center w-full min-h-11 rounded-full bg-[#D64933] hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 touch-manipulation transition-all duration-200 active:scale-95 shadow-md shadow-red-900/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D64933]"
            >
              Let's Talk
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export { Header };
