import { FeedCard } from "@/components/feed/FeedCard"

const MOCK_FEED_ITEMS = [
    {
        id: "1",
        title: "EcoSphere: AI-driven Sustainability Platform",
        description: "Building a platform to track and reduce carbon footprint using satellite imagery and AI analysis. Looking for ML engineers and environmentally conscious UX designers.",
        author: "Elena Rodriguez",
        type: "project" as const,
        aiScore: 98,
        tags: ["Climate Tech", "Machine Learning", "React"]
    },
    {
        id: "2",
        title: "The Future of Decentralized Identity",
        description: "A deep dive discussion into how ZK-rollups can enable private, verifiable identity on-chain without compromising user data.",
        author: "David Chen",
        type: "discussion" as const,
        aiScore: 95,
        tags: ["Blockchain", "Privacy", "Zero Knowledge"]
    },
    {
        id: "3",
        title: "NeuroLink Interface Prototype",
        description: "Early stage BCI interface for controlling smart home devices via EEG patterns. Requires experience in signal processing.",
        author: "Sarah O'Connor",
        type: "project" as const,
        aiScore: 92,
        tags: ["Neurotech", "Hardware", "Python"]
    }
]

export default function FeedPage() {
    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Your Daily Feed</h1>
                <p className="text-muted-foreground mt-2">Curated by Aura AI based on your interests in Climate Tech and AI.</p>
            </div>

            <div className="grid gap-6">
                {MOCK_FEED_ITEMS.map((item) => (
                    <FeedCard key={item.id} item={item} />
                ))}
            </div>
        </div>
    )
}
