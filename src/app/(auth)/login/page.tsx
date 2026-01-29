"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ShieldCheck, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export default function LoginPage() {
    const router = useRouter()
    const [isLoading, setIsLoading] = React.useState(false)

    async function onSubmit(event: React.FormEvent) {
        event.preventDefault()
        setIsLoading(true)

        // Simulate login delay
        setTimeout(() => {
            setIsLoading(false)
            router.push("/feed")
        }, 1000)
    }

    return (
        <Card className="border-muted/50 shadow-2xl backdrop-blur-sm bg-card/95">
            <CardHeader className="space-y-1 text-center">
                <div className="flex justify-center mb-4">
                    <div className="p-3 rounded-full bg-primary/10 text-primary">
                        <ShieldCheck size={32} />
                    </div>
                </div>
                <CardTitle className="text-2xl font-bold tracking-tight">
                    PersistPro
                </CardTitle>
                <CardDescription>
                    Enter your invite code or credentials to access the platform.
                </CardDescription>
            </CardHeader>
            <form onSubmit={onSubmit}>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Input
                            id="email"
                            placeholder="name@example.com"
                            type="email"
                            autoCapitalize="none"
                            autoComplete="email"
                            autoCorrect="off"
                            disabled={isLoading}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Input
                            id="password"
                            placeholder="Password"
                            type="password"
                            autoCapitalize="none"
                            autoComplete="current-password"
                            disabled={isLoading}
                            required
                        />
                    </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-4">
                    <Button className="w-full" disabled={isLoading}>
                        {isLoading ? "Authenticating..." : "Sign In"}
                        {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
                    </Button>
                    <div className="text-center text-xs text-muted-foreground">
                        <Link href="/invite" className="hover:text-primary underline underline-offset-4">
                            Don't have an account? Redeem Invite
                        </Link>
                    </div>
                </CardFooter>
            </form>
        </Card>
    )
}
