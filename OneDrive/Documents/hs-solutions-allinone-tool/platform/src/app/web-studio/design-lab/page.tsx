"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Palette,
    Sparkles,
    Layers,
    MousePointer2,
    Zap,
    Code,
    Eye,
    Settings,
    Layout,
    Type
} from "lucide-react";

export default function DesignLabPage() {
    const [activeTab, setActiveTab] = useState("components");
    const [accentColor, setAccentColor] = useState("#F59E0B"); // Gold

    return (
        <div className="min-h-screen p-6 md:p-10">
            <div className="max-w-6xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="space-y-2">
                        <div className="flex items-center gap-3 text-accent mb-2">
                            <Sparkles className="w-8 h-8" />
                            <h1 className="text-3xl md:text-5xl font-bold font-sans">Design Lab</h1>
                        </div>
                        <p className="text-muted-foreground text-lg max-w-2xl">
                            Standardize your brand aesthetic using the Gorgeous UI Framework. Fast-track prototyping with premium, high-fidelity components.
                        </p>
                    </div>

                    <div className="flex bg-background/50 backdrop-blur-md rounded-xl p-1 border border-border/40">
                        {["components", "presets", "blueprints"].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab ? "bg-accent text-white shadow-lg" : "text-muted-foreground hover:text-foreground"}`}
                            >
                                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">

                    {/* Controls Sidebar */}
                    <div className="xl:col-span-1 space-y-6">
                        <Card className="border-border/40">
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <Settings className="w-4 h-4 text-accent" />
                                    Visual Tokens
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-3">
                                    <Label className="text-xs uppercase tracking-widest text-muted-foreground">Accent Color</Label>
                                    <div className="flex flex-wrap gap-2">
                                        {["#F59E0B", "#3B82F6", "#8B5CF6", "#EC4899", "#10B981"].map((color) => (
                                            <button
                                                key={color}
                                                onClick={() => setAccentColor(color)}
                                                className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${accentColor === color ? "border-white scale-110" : "border-transparent"}`}
                                                style={{ backgroundColor: color }}
                                            />
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <Label className="text-xs uppercase tracking-widest text-muted-foreground">Glass Intensity</Label>
                                    <input type="range" className="w-full accent-accent" />
                                </div>

                                <div className="space-y-3">
                                    <Label className="text-xs uppercase tracking-widest text-muted-foreground">Border Radius</Label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {["none", "md", "2xl"].map((r) => (
                                            <button key={r} className="p-2 border border-border/40 rounded text-xs hover:border-accent">{r}</button>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <div className="p-4 bg-accent/10 rounded-xl border border-accent/20 space-y-3">
                            <div className="flex items-center gap-2 text-accent">
                                <Zap className="w-4 h-4" />
                                <span className="text-sm font-bold uppercase tracking-wider">The Wow Factor</span>
                            </div>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                                Gorgeous UI uses a dark base (Slate 950) with glassmorphism for maximum visual depth and high-end aesthetics.
                            </p>
                        </div>
                    </div>

                    {/* Canvas Area */}
                    <div className="xl:col-span-3 space-y-8">

                        {/* Component Previews */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            {/* Card Example */}
                            <div className="space-y-4">
                                <div className="flex items-center justify-between px-2">
                                    <span className="text-sm font-medium flex items-center gap-2">
                                        <Layers className="w-4 h-4 text-accent" />
                                        Glass Card
                                    </span>
                                    <Code className="w-4 h-4 text-muted-foreground cursor-pointer hover:text-accent" />
                                </div>
                                <Card className="border-border/40 bg-white/5 backdrop-blur-2xl shadow-2xl relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 blur-3xl -mr-16 -mt-16 group-hover:bg-accent/30 transition-colors" />
                                    <CardHeader>
                                        <CardTitle>Premium Feature</CardTitle>
                                        <CardDescription>High-fidelity data visualization and analytics.</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="h-32 bg-accent/10 rounded-lg flex items-center justify-center border border-accent/20 border-dashed">
                                            <Palette className="w-8 h-8 text-accent/20" />
                                        </div>
                                    </CardContent>
                                    <CardFooter>
                                        <Button className="w-full" style={{ backgroundColor: accentColor }}>View Analytics</Button>
                                    </CardFooter>
                                </Card>
                            </div>

                            {/* Data Viz Mockup */}
                            <div className="space-y-4">
                                <div className="flex items-center justify-between px-2">
                                    <span className="text-sm font-medium flex items-center gap-2">
                                        <MousePointer2 className="w-4 h-4 text-accent" />
                                        Micro-Interaction
                                    </span>
                                    <Code className="w-4 h-4 text-muted-foreground cursor-pointer hover:text-accent" />
                                </div>
                                <div className="p-8 rounded-2xl bg-slate-900 border border-border/40 flex flex-col items-center justify-center gap-4 text-center">
                                    <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center text-accent animate-bounce">
                                        <TrendingUp className="w-8 h-8" />
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="font-bold text-xl">+42% Conversion</h4>
                                        <p className="text-xs text-muted-foreground">Optimized by AI Strategy</p>
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/* Design System Preview */}
                        <Card className="border-border/40">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <CardTitle>Global Style Guide</CardTitle>
                                        <CardDescription>Typography and Base Elements</CardDescription>
                                    </div>
                                    <Button variant="outline" size="sm" className="gap-2">
                                        <Eye className="w-4 h-4" />
                                        Preview Full Site
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                        <div className="space-y-4">
                                            <Label className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-bold">Typography</Label>
                                            <div className="space-y-2">
                                                <h1 className="text-4xl font-bold text-accent">Heading 1</h1>
                                                <h2 className="text-2xl font-bold font-sans">Heading 2</h2>
                                                <p className="text-sm text-muted-foreground leading-relaxed">
                                                    Body text uses a balanced line-height and generous letter spacing for readability. HS Solutions prioritizes clarity in complex marketing dashboards.
                                                </p>
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <Label className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-bold">Standard UI Action</Label>
                                            <div className="flex flex-col gap-3">
                                                <Button className="w-full justify-between" style={{ backgroundColor: accentColor }}>
                                                    Primary Action <Zap className="w-4 h-4" />
                                                </Button>
                                                <Button variant="outline" className="w-full">Secondary Outline</Button>
                                                <Button variant="ghost" className="w-full text-xs">Tertiary Link Action</Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                    </div>
                </div>

            </div>
        </div>
    );
}

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
    return <span className={`text-sm font-medium ${className}`}>{children}</span>;
}

function TrendingUp(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
            <polyline points="16 7 22 7 22 13" />
        </svg>
    );
}
