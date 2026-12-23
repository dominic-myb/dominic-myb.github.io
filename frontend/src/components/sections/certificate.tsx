import { HiOutlineArrowTopRightOnSquare } from 'react-icons/hi2';
import { SectionHeading } from '@/components/ui/section-heading';
import { CERTIFICATES, SECTION_IDS } from '@/constants/portfolio-data';

function Certificate() {
  return (
    <section
      id={SECTION_IDS.certificates}
      className="scroll-mt-20 sm:scroll-mt-24 w-full bg-zinc-100/70 dark:bg-zinc-900/35 border-t border-zinc-200/60 dark:border-zinc-800/60"
    >
      <div className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <SectionHeading
        tag="Credentials"
        title="Certifications"
        description="Verified certifications in responsive web design standards, modern layout techniques, and JavaScript problem-solving."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {CERTIFICATES.map((cert) => {
          const PlatformIcon = cert.platformIcon;
          return (
            <div
              key={cert.id}
              className="flex flex-col justify-between bg-white/70 dark:bg-zinc-900/60 backdrop-blur-md rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 p-5 sm:p-7 shadow-sm hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-200"
            >
              <div>
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center p-2.5 border border-zinc-200/60 dark:border-zinc-700/60 shrink-0">
                    <PlatformIcon
                      className="w-6 h-6 text-zinc-800 dark:text-zinc-100"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-100">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-medium text-[#D64933]">
                      {cert.platform}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                  {cert.description}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800">
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-900 dark:text-zinc-100 hover:text-[#D64933] dark:hover:text-[#D64933] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D64933] rounded-lg py-1 max-md:min-h-11 max-md:-my-2 max-md:px-2 max-md:-mx-2 pointer-coarse:min-h-11 pointer-coarse:-my-2 pointer-coarse:px-2 pointer-coarse:-mx-2 touch-manipulation"
                  aria-label={`View ${cert.title} certificate on ${cert.platform}`}
                >
                  <span>View Verified Certificate</span>
                  <HiOutlineArrowTopRightOnSquare
                    className="w-3.5 h-3.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          );
        })}
      </div>
      </div>
    </section>
  );
}

export { Certificate };
