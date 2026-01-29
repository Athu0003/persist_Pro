import { Header } from "@/components/layout/Header"
import { Sidebar } from "@/components/layout/Sidebar"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex min-h-screen bg-background text-foreground">
            <Sidebar />
            <div className="flex flex-col flex-1 md:pl-64 transition-all w-full">
                <Header />
                <main className="flex-1 p-6 md:p-8 animate-in fade-in duration-500">
                    {children}
                </main>
            </div>
        </div>
    )
}
