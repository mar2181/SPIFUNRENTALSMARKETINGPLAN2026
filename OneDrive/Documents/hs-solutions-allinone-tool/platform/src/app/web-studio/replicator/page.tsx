"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Upload,
    Video,
    Search,
    Layers,
    Code,
    CheckCircle2,
    Clock,
    AlertCircle,
    Copy,
    ChevronRight
} from "lucide-react";

export default function ReplicatorPage() {
    const [url, setUrl] = useState("");
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [analysisResult, setAnalysisResult] = useState<any>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0]);
        }
    };

    const startAnalysis = async () => {
        if (!selectedFile) return alert("Please upload a video file first.");

        setIsAnalyzing(true);
        setAnalysisResult(null);
        setProgress(10); // Start progress

        // Simulated progress interval for UX
        const interval = setInterval(() => {
            setProgress((prev) => (prev >= 90 ? 90 : prev + 5));
        }, 800);

        try {
            const formData = new FormData();
            formData.append("file", selectedFile);

            const response = await fetch("/api/replicate", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error || "Replication failed");
            }

            const data = await response.json();
            setAnalysisResult(data);
            setProgress(100);
        } catch (error: any) {
            console.error(error);
            alert(`Error: ${error.message}`);
            setProgress(0);
        } finally {
            clearInterval(interval);
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="min-h-screen p-6 md:p-10">
            <div className="max-w-5xl mx-auto space-y-8">

                {/* Header */}
                <div className="space-y-2">
                    <div className="flex items-center gap-3 text-accent mb-2">
                        <Video className="w-8 h-8" />
                        <h1 className="text-3xl md:text-5xl font-bold font-sans">Website Replicator</h1>
                    </div>
                    <p className="text-muted-foreground text-lg max-w-2xl">
                        Analyze website screen recordings to extract design blueprints, typography, and layout structure for exact replication.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Input Panel */}
                    <div className="lg:col-span-1 space-y-6">
                        <Card className="border-accent/20 bg-accent/5 backdrop-blur-md">
                            <CardHeader>
                                <CardTitle className="text-xl">Target Media</CardTitle>
                                <CardDescription>Upload a video or provide a Loom link</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Input
                                        placeholder="Loom or YouTube URL (Coming Soon)"
                                        value={url}
                                        onChange={(e) => setUrl(e.target.value)}
                                        className="bg-background/50"
                                        disabled
                                    />
                                </div>
                                <div className="relative group cursor-pointer">
                                    <input
                                        type="file"
                                        accept="video/mp4,video/webm"
                                        onChange={handleFileChange}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                    />
                                    <div className={`border-2 border-dashed ${selectedFile ? 'border-accent bg-accent/10' : 'border-border/60'} group-hover:border-accent/40 rounded-xl p-8 transition-colors flex flex-col items-center gap-3 bg-background/20`}>
                                        <Upload className={`w-10 h-10 ${selectedFile ? 'text-accent' : 'text-muted-foreground'} group-hover:text-accent transition-colors`} />
                                        <span className="text-sm font-medium text-muted-foreground">
                                            {selectedFile ? selectedFile.name : "Upload MP4 Recording"}
                                        </span>
                                    </div>
                                </div>
                                <Button
                                    onClick={startAnalysis}
                                    disabled={isAnalyzing}
                                    className="w-full bg-accent text-white hover:bg-accent/90 shadow-lg shadow-accent/20"
                                >
                                    {isAnalyzing ? "Analyzing..." : "Analyze Blueprint"}
                                    {!isAnalyzing && <Search className="w-4 h-4 ml-2" />}
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Analysis Steps */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground px-2">Analysis Steps</h3>
                            <div className="space-y-3">
                                {[
                                    { step: "Pixel Mapping", done: progress > 20, active: progress > 0 && progress <= 20 },
                                    { step: "Color Palette Extraction", done: progress > 45, active: progress > 20 && progress <= 45 },
                                    { step: "Typography Analysis", done: progress > 70, active: progress > 45 && progress <= 70 },
                                    { step: "Layout Blueprinting", done: progress === 100, active: progress > 70 && progress < 100 },
                                ].map((s, i) => (
                                    <div key={i} className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${s.done ? "border-green-500/20 bg-green-500/5 text-green-400" : s.active ? "border-accent/50 bg-accent/5 text-accent animate-pulse" : "border-border/40 text-muted-foreground"}`}>
                                        {s.done ? <CheckCircle2 className="w-4 h-4" /> : s.active ? <Clock className="w-4 h-4" /> : <div className="w-4 h-4 rounded-full border border-current opacity-20" />}
                                        <span className="text-sm font-medium">{s.step}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Result Panel */}
                    <div className="lg:col-span-2 space-y-6">
                        <Card className="min-h-[500px] border-border/40 overflow-hidden flex flex-col">
                            <div className="bg-muted/30 p-4 border-b border-border/40 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="flex gap-1.5">
                                        <div className="w-3 h-3 rounded-full bg-red-400/50" />
                                        <div className="w-3 h-3 rounded-full bg-orange-400/50" />
                                        <div className="w-3 h-3 rounded-full bg-green-400/50" />
                                    </div>
                                    <span className="text-xs font-mono text-muted-foreground ml-4">replication_blueprint.md</span>
                                </div>
                                <Button variant="ghost" size="sm" className="h-8 text-xs gap-1.5">
                                    <Copy className="w-3.5 h-3.5" />
                                    Copy
                                </Button>
                            </div>

                            <CardContent className="flex-1 p-0 flex flex-col items-center justify-center relative overflow-hidden bg-slate-950/50">
                                {!isAnalyzing && !analysisResult && (
                                    <div className="text-center space-y-4 px-10">
                                        <div className="w-20 h-20 rounded-full bg-accent/5 flex items-center justify-center mx-auto border border-accent/10">
                                            <Layers className="w-10 h-10 text-accent/20" />
                                        </div>
                                        <div className="space-y-1">
                                            <h3 className="font-semibold text-lg">No Analysis Active</h3>
                                            <p className="text-sm text-muted-foreground max-w-xs">
                                                Upload a video recording to start generating your design replication blueprint.
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {isAnalyzing && (
                                    <div className="w-full max-w-sm space-y-4 px-6 text-center">
                                        <div className="relative h-1 w-full bg-muted rounded-full overflow-hidden">
                                            <div
                                                className="absolute inset-y-0 left-0 bg-accent transition-all duration-300"
                                                style={{ width: `${progress}%` }}
                                            />
                                        </div>
                                        <p className="text-sm font-mono text-accent">{progress}% Complete</p>
                                        <p className="text-xs text-muted-foreground uppercase tracking-widest">Dissecting Video Frames...</p>
                                    </div>
                                )}

                                {analysisResult && (
                                    <div className="w-full h-full p-6 font-mono text-sm overflow-auto text-blue-100/80 text-left">
                                        <div className="space-y-4">
                                            <p className="text-accent"># Analysis Report: {analysisResult.blueprint.layout.substring(0, 30)}...</p>

                                            {/* Blueprint Details */}
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="p-4 border border-blue-500/10 bg-blue-500/5 rounded-lg space-y-2">
                                                    <p className="text-green-400">// Layout Architecture</p>
                                                    <p className="text-xs">{analysisResult.blueprint.layout}</p>
                                                </div>
                                                <div className="p-4 border border-accent/10 bg-accent/5 rounded-lg space-y-2">
                                                    <p className="text-accent">// Color Palette</p>
                                                    <div className="flex gap-2 flex-wrap">
                                                        {analysisResult.blueprint.colors.map((c: string, i: number) => (
                                                            <div key={i} className="flex items-center gap-1">
                                                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: c }} />
                                                                <span className="text-xs">{c}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Code Block */}
                                            <div className="p-4 border border-purple-500/10 bg-purple-500/5 rounded-lg space-y-2 text-xs overflow-hidden">
                                                <p className="text-purple-400">// Implementation Preview</p>
                                                <pre className="overflow-x-auto p-2 bg-black/20 rounded">
                                                    {analysisResult.code.substring(0, 500)}...
                                                </pre>
                                            </div>

                                            <Button
                                                className="w-full mt-4 bg-accent/20 text-accent border border-accent/30 hover:bg-accent/30"
                                                onClick={() => navigator.clipboard.writeText(analysisResult.code)}
                                            >
                                                Copy Full Code <Copy className="w-4 h-4 ml-2" />
                                            </Button>
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* Warning Toast (Simulated) */}
                <div className="fixed bottom-8 right-8 max-w-sm">
                    <div className="bg-background border border-border rounded-xl p-4 shadow-2xl flex gap-3 animate-in slide-in-from-right">
                        <div className="p-2 rounded-lg bg-blue-500/10">
                            <AlertCircle className="w-5 h-5 text-blue-400" />
                        </div>
                        <div>
                            <p className="font-semibold text-sm">Expert Tip</p>
                            <p className="text-xs text-muted-foreground">For best results, record at 1080p and ensure you hover over buttons to capture their states.</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
