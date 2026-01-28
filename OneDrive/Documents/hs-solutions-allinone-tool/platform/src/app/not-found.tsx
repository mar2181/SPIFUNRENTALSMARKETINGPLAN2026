import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, MoveLeft } from "lucide-react";

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-8 animate-fade-in">
            <div className="relative">
                <div className="absolute -inset-10 bg-accent/20 blur-[100px] rounded-full pointer-events-none" />
                <h1 className="text-[12rem] font-black leading-none tracking-tighter text-white/5 select-none">
                    404
                </h1>
                <div className="absolute inset-0 flex flex-col items-center justify-center space-y-2">
                    <h2 className="text-4xl font-bold font-sans tracking-tight text-white px-4 py-2 bg-background/50 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl">
                        System Check Failed
                    </h2>
                    <p className="text-accent font-medium uppercase tracking-[0.3em] text-sm">
                        Coordinate Not Found
                    </p>
                </div>
            </div>

            <div className="max-w-md space-y-6">
                <p className="text-muted-foreground text-lg leading-relaxed">
                    The module you're looking for has moved or hasn't been initialized yet. Let's get you back to the command center.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                    <Button asChild className="h-12 px-8 bg-accent text-black font-bold hover:bg-accent/90 shadow-lg shadow-accent/20 transition-all hover:scale-105">
                        <Link href="/">
                            <Home className="w-4 h-4 mr-2" />
                            Return Home
                        </Link>
                    </Button>
                    <Button asChild variant="outline" className="h-12 px-8 border-white/10 hover:bg-white/5 backdrop-blur-sm transition-all group">
                        <Link href="javascript:history.back()">
                            <MoveLeft className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
                            Go Back
                        </Link>
                    </Button>
                </div>
            </div>

            {/* Grid background effect */}
            <div className="fixed inset-0 -z-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>
    );
}
