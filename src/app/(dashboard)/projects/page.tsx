import { ProjectCard } from "@/components/projects/ProjectCard"

const PROJECTS = [
    { title: "EcoSphere Core", description: "Main repository for the satellite analysis engine.", members: 12 },
    { title: "NeuroLink Firmware", description: "Embedded C++ code for the BCI headset.", members: 5 },
    { title: "DeFi Privacy Layer", description: "ZK-snark implementation for the identity module.", members: 8 }
]

export default function ProjectsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Active Projects</h1>
                <p className="text-muted-foreground mt-2">Manage your collaborative workspaces and repositories.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {PROJECTS.map((project) => (
                    <ProjectCard key={project.title} {...project} />
                ))}
            </div>
        </div>
    )
}
