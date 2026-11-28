import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectGallery } from "@/components/sections/project-gallery";
import { projects } from "@/data/content";

export function Projects() {
  return (
    <section id="proyectos" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Proyectos" title="Trabajos de ingeniería, montaje y fabricación">
          Una muestra de las líneas de trabajo de la empresa: estructuras metálicas, instalaciones eléctricas, tableros y montajes.
        </SectionHeading>
        <ProjectGallery projects={projects} />
      </div>
    </section>
  );
}
