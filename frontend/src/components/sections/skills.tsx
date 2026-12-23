import { SectionHeading } from '@/components/ui/section-heading';
import { SECTION_IDS, SKILL_CATEGORIES } from '@/constants/portfolio-data';

export function Skills() {
  return (
    <section
      id={SECTION_IDS.skills}
      className="scroll-mt-20 sm:scroll-mt-24 w-full bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200/60 dark:border-zinc-800/60"
    >
      <div className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <SectionHeading
        tag="Technologies & Tools"
        title="Technical Skills"
        description="Technologies, frameworks, and programming languages I have worked with across frontend, backend, and development workflows."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {SKILL_CATEGORIES.map((category) => (
          <div
            key={category.title}
            className="bg-white/70 dark:bg-zinc-900/60 backdrop-blur-md rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 p-5 sm:p-6 shadow-sm hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-200"
          >
            <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D64933]" />
              {category.title}
            </h3>

            <div className="flex flex-wrap gap-2 sm:gap-2.5">
              {category.skills.map((skill) => {
                const SkillIcon = skill.icon;
                return (
                  <div
                    key={skill.name}
                    className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg bg-zinc-100/90 dark:bg-zinc-800/90 border border-zinc-200/60 dark:border-zinc-700/60 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:scale-105 transition-transform"
                  >
                    {SkillIcon ? (
                      <SkillIcon
                        className="w-4 h-4 shrink-0 text-zinc-700 dark:text-zinc-300"
                        aria-hidden="true"
                      />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                    )}
                    <span>{skill.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}
