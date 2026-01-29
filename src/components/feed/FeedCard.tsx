
import { Star, MessageSquare, Share2, ThumbsUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

interface FeedItem {
    id: string
    title: string
    description: string
    author: string
    type: "project" | "person" | "discussion"
    aiScore: number
    tags: string[]
}

export function FeedCard({ item }: { item: FeedItem }) {
    return (
        <Card className="hover:border-primary/50 transition-colors">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle>{item.title}</CardTitle>
                        <div className="text-sm text-muted-foreground mt-1">by {item.author}</div>
                    </div>
                    <div className="flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded-full text-xs font-semibold">
                        <Star className="w-3 h-3 fill-primary" />
                        <span>AI Score: {item.aiScore}</span>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-3">{item.description}</p>
                <div className="flex gap-2 mt-4">
                    {item.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 bg-secondary rounded text-xs text-secondary-foreground">{tag}</span>
                    ))}
                </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t pt-4">
                <div className="flex gap-4">
                    <Button variant="ghost" size="sm" className="h-8 gap-2 text-muted-foreground">
                        <ThumbsUp className="w-4 h-4" />
                        <span>Like</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 gap-2 text-muted-foreground">
                        <MessageSquare className="w-4 h-4" />
                        <span>Comment</span>
                    </Button>
                </div>
                <Button variant="ghost" size="sm" className="h-8 gap-2 text-muted-foreground">
                    <Share2 className="w-4 h-4" />
                    <span>Share</span>
                </Button>
            </CardFooter>
        </Card>
    )
}
