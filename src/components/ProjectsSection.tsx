"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import { PROJECTS, ProjectItem } from "@/data/site";

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onViewAll: () => void;
}

export function ProjectsSection({ onSelectProject, onViewAll }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="section-band-projects relative overflow-x-clip py-14 sm:py-16 lg:py-[72px]"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <div className="mx-auto mb-3 h-[3px] w-14 rounded-full bg-[#F5B82E]" aria-hidden="true" />
          <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-[34px]">
            Our Completed Projects
          </h2>
          <p className="mt-1.5 text-[15px] text-[#DCE6F2]/90">
            A glimpse of the homes we&apos;ve built in and around Nirmal.
          </p>
        </Reveal>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.05} y={16}>
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                aria-label={`View project details for ${project.title}`}
                className="group relative block aspect-[16/10.5] w-full overflow-hidden rounded-xl border border-white/55 bg-[#08172C] text-left shadow-[0_12px_30px_rgba(0,0,0,0.4)] transition duration-300 hover:border-[#F5B82E] focus-visible:border-[#F5B82E]"
              >
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 290px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#051122]/90 via-[#051122]/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-2 p-3.5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <p className="font-heading text-sm font-bold text-white">{project.title}</p>
                  <p className="text-xs text-[#F5B82E]">
                    {project.area} &bull; {project.floors}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 text-center" delay={0.12}>
          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#F5B82E] px-6 py-2.5 text-[14.5px] font-bold text-[#081426] shadow-[0_6px_22px_rgba(245,184,46,0.22)] transition hover:bg-[#FFC94D] active:scale-[0.98]"
          >
            <span>View All Projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
