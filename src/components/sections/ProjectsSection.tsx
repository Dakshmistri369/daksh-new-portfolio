/**
 * src/components/sections/ProjectsSection.tsx
 * "RESEARCH & ENGINEERING PROJECTS"
 * Asymmetrical broadsheet clipping grid showcasing all 4 projects from Mistri Daksh Ashokkumar's resume.
 */

import { FEATURED_PROJECTS, type ProjectCaseFile } from '../../data/portfolioData';
import { ProjectClippingCard } from './ProjectClippingCard';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectCaseFile) => void;
  disableTilt: boolean;
}

export function ProjectsSection({ onSelectProject, disableTilt }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="section-rip-reveal relative z-10 py-16 sm:py-24 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto"
    >
      <div className="border-y-2 border-[var(--rule-strong)] py-4 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-press-accent mb-1.5">
            SECTION I // RESUME CASE FILES
          </p>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-ink-primary uppercase tracking-tight">
            RESEARCH &amp; ENGINEERING PROJECTS
          </h2>
        </div>
        <p className="font-mono text-xs uppercase tracking-wider text-ink-secondary max-w-sm">
          Select any torn press clipping to inspect full benchmarks, architecture, and technical notes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-7 lg:gap-8">
        {FEATURED_PROJECTS.map((project, idx) => {
          const isLead = idx === 0 || idx === 3;
          return (
            <div
              key={project.id}
              className={isLead ? 'md:col-span-7' : 'md:col-span-5'}
            >
              <ProjectClippingCard
                project={project}
                index={idx}
                featured={idx === 0}
                disableTilt={disableTilt}
                onSelect={onSelectProject}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
