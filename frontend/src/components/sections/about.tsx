import { SectionHeading } from '@/components/ui/section-heading';
import {
  PERSONAL_INFO,
  PROFILE_SOCIAL_LINKS,
  SECTION_IDS,
  SOCIAL_ICONS,
  TIMELINE,
} from '@/constants/portfolio-data';

export function About() {
  return (
    <section
      id={SECTION_IDS.about}
      className="scroll-mt-20 sm:scroll-mt-24 w-full bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200/60 dark:border-zinc-800/60"
    >
      <div className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <SectionHeading
        tag="About & Experience"
        title="Background & Education"
        description="A brief overview of my educational journey, hands-on academic training, and software development foundations."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Profile Card */}
        <div className="lg:col-span-5 bg-white/70 dark:bg-zinc-900/60 backdrop-blur-md rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 p-5 sm:p-7 lg:p-6 xl:p-8 shadow-sm">
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-5">
            <div className="relative">
              <div className="relative p-0.5 rounded-2xl overflow-hidden bg-[#D64933]/20 shadow-md">
                <span
                  aria-hidden="true"
                  className="pointer-events-none hidden motion-safe:block absolute -inset-1/2 bg-border-orbit motion-safe:animate-border-spin"
                />
                <img
                  src={PERSONAL_INFO.avatarUrl}
                  alt={`Portrait of ${PERSONAL_INFO.name}`}
                  className="relative block w-28 h-28 sm:w-32 sm:h-32 rounded-[14px] object-cover bg-zinc-100 dark:bg-zinc-800"
                  loading="eager"
                />
              </div>
              <span
                className="absolute -bottom-2 -right-2 z-10 bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full border-2 border-white dark:border-zinc-900"
                title="Active Developer"
              >
                IT Grad
              </span>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center justify-center sm:justify-start gap-1.5">
                <span>Hi, I'm {PERSONAL_INFO.firstName}</span>
                <span className="relative -top-1 inline-block shrink-0 leading-none origin-[70%_70%] motion-safe:animate-wave">
                  👋
                </span>
              </h3>
              <p className="text-sm font-medium text-[#D64933] mt-1">
                {PERSONAL_INFO.role} &bull; {PERSONAL_INFO.location}
              </p>
            </div>

            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {PERSONAL_INFO.bio}
            </p>

            {/* Quick Links & Actions */}
            <div className="pt-4 w-full flex flex-col gap-3 border-t border-zinc-200/60 dark:border-zinc-800/60">
              <div className="grid grid-cols-3 gap-2">
                {PROFILE_SOCIAL_LINKS.map((link) => {
                  const Icon = SOCIAL_ICONS[link.icon];
                  return (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center justify-center gap-1.5 min-w-0 px-2 sm:px-3 lg:px-2 xl:px-3 py-2 max-md:min-h-11 pointer-coarse:min-h-11 touch-manipulation rounded-xl text-xs font-medium whitespace-nowrap bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-zinc-700/60 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-200/80 dark:hover:bg-zinc-700/80 hover:border-zinc-300 dark:hover:border-zinc-600 transition-all active:scale-98 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D64933]"
                      aria-label={link.label}
                      title={link.name}
                    >
                      <Icon
                        className="w-3.5 h-3.5 shrink-0 opacity-75 group-hover:opacity-100 transition-opacity"
                        aria-hidden="true"
                      />
                      <span className="hidden min-[400px]:inline">{link.name}</span>
                    </a>
                  );
                })}
              </div>

              <a
                href={PERSONAL_INFO.resumeUrl}
                download={PERSONAL_INFO.resumeFileName}
                className="inline-flex items-center justify-center w-full text-center py-2 px-4 max-md:min-h-11 pointer-coarse:min-h-11 touch-manipulation rounded-xl text-xs font-semibold uppercase tracking-wider bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:hover:bg-zinc-200 dark:text-zinc-900 transition-colors active:scale-98 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D64933]"
              >
                Download Resumé (PDF)
              </a>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-6 flex items-center gap-2">
            <span>Academic & Professional Path</span>
          </h3>

          <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-zinc-200 dark:before:bg-zinc-800">
            {TIMELINE.map((item) => (
              <div
                key={item.id}
                className="relative group bg-white/60 dark:bg-zinc-900/40 backdrop-blur-sm rounded-xl border border-zinc-200/70 dark:border-zinc-800/70 p-4 sm:p-5 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all"
              >
                {/* Timeline node */}
                <div className="absolute -left-5.5 top-6 w-3 h-3 rounded-full bg-white dark:bg-zinc-900 border-2 border-[#D64933] group-hover:scale-125 transition-transform" />

                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-mono font-medium text-zinc-500 dark:text-zinc-400">
                    {item.period}
                  </span>
                  {item.tag && (
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#D64933]/10 text-[#D64933] border border-[#D64933]/20">
                      {item.tag}
                    </span>
                  )}
                </div>

                <h4 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                  {item.title}
                </h4>
                <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-2">
                  {item.institution}
                </p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
