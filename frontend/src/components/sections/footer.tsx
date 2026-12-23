import { HiOutlineArrowUp } from 'react-icons/hi2';
import { NAV_ITEMS, PERSONAL_INFO } from '@/constants/portfolio-data';

function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-950/50 py-10 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-6">
        {/* Name / Brand */}
        <div className="text-center">
          <h3 className="font-bold tracking-tighter text-2xl sm:text-4xl text-zinc-900 dark:text-zinc-50">
            {PERSONAL_INFO.name}
            <span className="text-[#D64933]">.</span>
          </h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            {PERSONAL_INFO.role} &bull; {PERSONAL_INFO.location}
          </p>
        </div>

        {/* Footer Navigation */}
        <nav
          aria-label="Footer Navigation"
          className="hidden sm:flex flex-wrap justify-center gap-6 max-md:gap-x-2 max-md:gap-y-1 pointer-coarse:gap-x-2 pointer-coarse:gap-y-1 text-sm text-zinc-600 dark:text-zinc-400"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex items-center justify-center rounded-lg max-md:min-h-11 max-md:min-w-11 max-md:px-3 pointer-coarse:min-h-11 pointer-coarse:min-w-11 pointer-coarse:px-3 touch-manipulation hover:text-zinc-950 dark:hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D64933]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Back to top button */}
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center justify-center gap-1.5 text-xs font-mono uppercase tracking-wider text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors py-1 px-3 max-md:min-h-11 max-md:px-4 pointer-coarse:min-h-11 pointer-coarse:px-4 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D64933]"
          aria-label="Scroll to top of page"
        >
          <HiOutlineArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          Back to top
        </button>

        {/* Copyright & Credit */}
        <div className="text-center text-xs text-zinc-400 dark:text-zinc-500 space-y-1 pt-4 border-t border-zinc-200/50 dark:border-zinc-800/50 w-full">
          <p>
            &copy; {currentYear} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p>Crafted with React, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}

export { Footer };
