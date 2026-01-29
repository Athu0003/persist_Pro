import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, FolderGit2 } from "lucide-react"

export function ProjectCard({ title, description, members }: { title: string, description: string, members: number }) {
    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                        <FolderGit2 className="h-6 w-6" />
                    </div>
                </div>
                <CardTitle className="mt-4">{title}</CardTitle>
                <CardDescription className="line-clamp-2">{description}</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{members} collaborators</span>
                </div>
            </CardContent>
            <CardFooter>
                <Button variant="outline" className="w-full">View Workspace</Button>
            </CardFooter>
        </Card>
    )
}
