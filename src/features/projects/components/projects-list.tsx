import { getProjects } from "../queries/projects.queries"
import { ProjectCard } from "./project-card"
import { EmptyProjectsState } from "./empty-projects-state"

export async function ProjectsList() {
  const projects = await getProjects()

  if (projects.length === 0) {
    return <EmptyProjectsState />
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  )
}
