import { useRef } from 'react';
import { SiGithub } from 'react-icons/si';
import { SectionHeading } from '@/components/ui/section-heading';
import { PROJECTS, SECTION_IDS, type Project } from '@/constants/portfolio-data';

function ProjectCard({ project }: { project: Project }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((err: Error) => {
          if (err.name !== "AbortError") {
            // Ignore video abort when rapidly hovering
          }
        });
      }
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
  };

  return (
    <article
      className="group flex flex-col bg-white/70 dark:bg-zinc-900/60 backdrop-blur-md rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 overflow-hidden shadow-sm hover:shadow-xl hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Video & Thumbnail Container */}
      <div className="relative aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        <img
          src={project.thumbnail}
          alt={`Preview of project ${project.title}`}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />
        <video
          ref={videoRef}
          preload="metadata"
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <source src={project.video.webm} type="video/webm" />
          <source src={project.video.mp4} type="video/mp4" />
        </video>

        {/* Video badge hint */}
        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md text-[10px] font-medium tracking-wide text-white opacity-90 group-hover:opacity-0 transition-opacity pointer-events-none">
          Hover to preview
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-[#D64933] transition-colors">
            {project.title}
          </h3>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center shrink-0 p-1.5 max-md:min-w-11 max-md:min-h-11 max-md:-m-1.5 pointer-coarse:min-w-11 pointer-coarse:min-h-11 pointer-coarse:-m-1.5 touch-manipulation rounded-lg text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D64933]"
              aria-label={`View ${project.title} on GitHub`}
            >
              <SiGithub className="w-5 h-5" aria-hidden="true" />
            </a>
          )}
        </div>

        <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5 flex-1">
          {project.description}
        </p>

        {/* Tech Badges */}
        <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80">
          <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 mb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider">
              Built with:
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="px-2.5 py-1 text-xs font-medium rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-700/50"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section
      id={SECTION_IDS.projects}
      className="scroll-mt-20 sm:scroll-mt-24 py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-zinc-200/60 dark:border-zinc-800/60"
    >
      <SectionHeading
        tag="Featured Work"
        title="Projects"
        description="A selection of personal and academic projects highlighting full-stack development, game development, and responsive web design."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

export { Projects };
