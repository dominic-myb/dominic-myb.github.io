import { useState, useEffect } from 'react';
import { HiOutlineBars3, HiOutlineXMark } from 'react-icons/hi2';
import { cn } from '@/lib/utils/cn';

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contacts" },
];

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-4 sm:top-6 left-0 right-0 z-50 flex justify-center px-4">
      <nav
        aria-label="Main Navigation"
        className={cn(
          "flex h-14 sm:h-16 w-full max-w-5xl items-center justify-between rounded-full px-4 sm:px-6 transition-all duration-300",
          "bg-white/80 backdrop-blur-md border border-black/10 shadow-lg shadow-black/5",
          "dark:bg-zinc-900/70 dark:backdrop-blur-md dark:border-white/10 dark:shadow-2xl dark:shadow-black/40",
          scrolled && "shadow-xl border-black/15 dark:border-white/15",
        )}
      >
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, "#hero")}
          className="inline-flex items-center group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D64933] rounded-full p-1"
        >
          <span className="font-bold tracking-tight text-base sm:text-lg text-zinc-900 dark:text-zinc-100 group-hover:text-zinc-600 dark:group-hover:text-white transition-colors duration-200">
            Dominic Esguerra
            <span className="inline-block leading-none text-[#D64933] origin-[0%_82%] motion-safe:transition-transform duration-200 motion-safe:group-hover:scale-150">
              .
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center space-x-7 text-sm font-medium text-zinc-600 dark:text-zinc-300">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="hover:text-zinc-950 dark:hover:text-white transition-colors duration-150 relative py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D64933] rounded-md"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Action Button & Mobile Toggle */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          <a
            href="#contacts"
            onClick={(e) => handleNavClick(e, "#contacts")}
            className="bg-[#D64933] hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider px-4 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all duration-200 active:scale-95 shadow-md shadow-red-900/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D64933]"
          >
            Let's Talk
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2 rounded-full text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors focus-visible:outline-2 focus-visible:outline-[#D64933]"
          >
            {mobileMenuOpen ? (
              <HiOutlineXMark className="w-5 h-5" aria-hidden="true" />
            ) : (
              <HiOutlineBars3 className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-18 sm:top-20 left-4 right-4 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xl p-5 transition-all">
          <ul className="flex flex-col space-y-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="block py-2 px-3 text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

export { Header };
