"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
    Home,
    Users,
    Briefcase,
    Settings,
    Layers,
    Sparkles
} from "lucide-react"

import { cn } from "@/lib/utils"

const navigation = [
    { name: "My Feed", href: "/feed", icon: Home },
    { name: "Projects", href: "/projects", icon: Briefcase },
    { name: "Network", href: "/network", icon: Users },
    { name: "Spaces", href: "/spaces", icon: Layers },
]

export function Sidebar() {
    const pathname = usePathname()

    return (
        <div className="hidden border-r bg-card/50 backdrop-blur-xl md:block w-64 flex-col h-full fixed inset-y-0 z-50">
            <div className="flex h-14 items-center border-b px-6">
                <Link href="/feed" className="flex items-center gap-2 font-bold text-lg">
                    <Sparkles className="h-5 w-5 text-primary" />
                    <span>PersistPro</span>
                </Link>
            </div>
            <div className="flex-1 overflow-auto py-4">
                <nav className="grid items-start px-4 text-sm font-medium">
                    {navigation.map((item) => {
                        const isActive = pathname === item.href
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary",
                                    isActive
                                        ? "bg-primary/10 text-primary"
                                        : "text-muted-foreground hover:bg-muted"
                                )}
                            >
                                <item.icon className="h-4 w-4" />
                                {item.name}
                            </Link>
                        )
                    })}
                </nav>
            </div>
            <div className="mt-auto p-4 border-t">
                <Link
                    href="/settings"
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted"
                >
                    <Settings className="h-4 w-4" />
                    <span>Settings</span>
                </Link>
            </div>
        </div>
    )
}
