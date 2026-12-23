import { useEffect, useRef, useState } from 'react';
import type { IconType } from 'react-icons';
import { FaLinkedinIn } from 'react-icons/fa6';
import { HiOutlineArrowTopRightOnSquare, HiOutlineCheck, HiOutlineEnvelope } from 'react-icons/hi2';
import { SiGithub, SiLeetcode } from 'react-icons/si';
import { SectionHeading } from '@/components/ui/section-heading';
import {
  PERSONAL_INFO,
  PROFILE_SOCIAL_LINKS,
  SECTION_IDS,
  type SocialLink,
} from '@/constants/portfolio-data';
import { cn } from '@/lib/utils/cn';

const SOCIAL_ICONS: Record<SocialLink['icon'], IconType> = {
  github: SiGithub,
  linkedin: FaLinkedinIn,
  leetcode: SiLeetcode,
  email: HiOutlineEnvelope,
};

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copyTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
      copyTimeoutRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimeoutRef.current = null;
      }, 2500);
    } catch (error) {
      console.error("Failed to copy email address:", error);
    }
  };

  return (
    <section
      id={SECTION_IDS.contact}
      className="scroll-mt-20 sm:scroll-mt-24 py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-zinc-200/60 dark:border-zinc-800/60"
    >
      <SectionHeading
        tag="Get in Touch"
        title="Let's Connect"
        description="I am currently open to entry-level / junior software developer roles and collaborative opportunities."
        align="center"
      />

      <div className="max-w-2xl mx-auto flex flex-col items-center gap-8">
        {/* Email Direct Card */}
        <div className="w-full bg-white/80 dark:bg-zinc-900/70 backdrop-blur-md rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 p-6 sm:p-8 text-center shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-[#D64933]/10 text-[#D64933] flex items-center justify-center mx-auto mb-4">
            <HiOutlineEnvelope className="w-6 h-6" aria-hidden="true" />
          </div>

          <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-1">
            Send an Email
          </h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-5 font-mono break-all">
            {PERSONAL_INFO.email}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center justify-center max-md:min-h-11 pointer-coarse:min-h-11 touch-manipulation px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#D64933] hover:bg-red-700 text-white transition-all duration-200 active:scale-95 shadow-md shadow-red-900/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D64933]"
            >
              Compose Message
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-grid place-items-center max-md:min-h-11 pointer-coarse:min-h-11 touch-manipulation px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 border border-zinc-200/80 dark:border-zinc-700/60 transition-all duration-200 cursor-pointer select-none active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D64933]"
            >
              <span
                className={cn(
                  "col-start-1 row-start-1 inline-flex items-center justify-center gap-1.5",
                  !copied && "invisible",
                )}
                aria-hidden={!copied}
              >
                <span>Copied to Clipboard!</span>
                <HiOutlineCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              </span>
              <span
                className={cn("col-start-1 row-start-1", copied && "invisible")}
                aria-hidden={copied}
              >
                Copy Email Address
              </span>
            </button>
          </div>
        </div>

        {/* Social Platforms */}
        <div className="w-full flex flex-col items-center">
          <p className="text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-mono mb-4">
            Or find me on
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {PROFILE_SOCIAL_LINKS.map((item) => {
              const Icon = SOCIAL_ICONS[item.icon];
              return (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 max-sm:size-12 sm:px-4 sm:py-2.5 max-md:min-h-11 pointer-coarse:min-h-11 touch-manipulation rounded-xl bg-white/70 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800/80 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-300 dark:hover:border-zinc-700 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D64933]"
                  aria-label={item.label}
                  title={item.name}
                >
                  <Icon className="w-5 h-5 sm:hidden" aria-hidden="true" />
                  <span className="hidden sm:inline">{item.name}</span>
                  <HiOutlineArrowTopRightOnSquare
                    className="hidden sm:block w-3.5 h-3.5 opacity-60"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
