import ProjectsHeroSection from "@/modules/guest/projects/components/organisms/ProjectsHeroSection";
import AvailabeProjects from "@/modules/guest/projects/components/organisms/AvailabeProjects";
import ProjectsOptions from "@/modules/guest/projects/components/organisms/ProjectsOptions";

export default function Projects() {
  return (
    <div>
      <ProjectsHeroSection />
      <ProjectsOptions />
      <AvailabeProjects />
    </div>
  );
}