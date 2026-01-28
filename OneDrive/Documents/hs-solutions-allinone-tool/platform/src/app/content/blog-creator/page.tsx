'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Image as ImageIcon, Send } from "lucide-react";

import { useState } from "react";
import { Loader2, Copy, Check, Download } from "lucide-react";

export default function BlogCreatorPage() {
    const [topic, setTopic] = useState("");
    const [audience, setAudience] = useState("");
    const [tone, setTone] = useState("");
    const [context, setContext] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedContent, setGeneratedContent] = useState("");
    const [isCopied, setIsCopied] = useState(false);

    const handleGenerate = async () => {
        if (!topic) return alert("Please enter a topic first.");
        setIsGenerating(true);
        try {
            // Placeholder for AI generation logic
            // We will connect this to a Next.js API route
            const response = await fetch("/api/generate-content", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ topic, audience, tone, context, type: "blog" })
            });

            if (!response.ok) throw new Error("Failed to generate content");

            const data = await response.json();
            setGeneratedContent(data.content);
        } catch (error) {
            console.error("Error generating content:", error);
            // Fallback for demo purposes if API isn't ready
            setGeneratedContent(`## ${topic}\n\n*Generated Draft Preview*\n\nThis is a placeholder for the AI-generated blog post about ${topic} for a ${audience} audience with a ${tone} tone.\n\n### Key Takeaways:\n- Point 1 based on context\n- Point 2 based on research\n- Point 3 based on market trends\n\nFull magazine-style content will appear here once the AI connection is live.`);
        } finally {
            setIsGenerating(false);
        }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(generatedContent);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };

    return (
        <div className="p-8 max-w-5xl mx-auto space-y-8 animate-fade-in font-body">

            <header className="space-y-2">
                <h1 className="text-3xl font-bold font-sans tracking-tight">Blog & Newsletter Creator</h1>
                <p className="text-muted-foreground">Transform raw thoughts into magazine-style content with gorgeous aesthetics.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Col: Setup */}
                <div className="lg:col-span-2 space-y-6">
                    <Card className="glass-panel border-primary/20">
                        <CardHeader>
                            <CardTitle>Content Setup</CardTitle>
                            <CardDescription>Define the core elements of your piece.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="topic">Topic / Headline</Label>
                                <Input
                                    id="topic"
                                    placeholder="e.g. The Future of AI Marketing Agencies"
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="audience">Target Audience</Label>
                                    <Input
                                        id="audience"
                                        placeholder="e.g. CEO, Marketing Directors"
                                        value={audience}
                                        onChange={(e) => setAudience(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="tone">Tone</Label>
                                    <Input
                                        id="tone"
                                        placeholder="e.g. Professional, Visionary"
                                        value={tone}
                                        onChange={(e) => setTone(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="context">Key Points / Raw Context</Label>
                                <Textarea
                                    id="context"
                                    placeholder="Paste your rough notes, bullet points, or research here..."
                                    className="min-h-[200px] resize-y"
                                    value={context}
                                    onChange={(e) => setContext(e.target.value)}
                                />
                            </div>

                            <div className="pt-4 flex gap-4">
                                <Button
                                    className="flex-1 bg-primary hover:bg-primary/90 text-white"
                                    onClick={handleGenerate}
                                    disabled={isGenerating}
                                >
                                    {isGenerating ? (
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    ) : (
                                        <Sparkles className="w-4 h-4 mr-2" />
                                    )}
                                    {isGenerating ? "Generating..." : "Generate Draft"}
                                </Button>
                                <Button variant="outline">
                                    Save Draft
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Col: Preview & Assets */}
                <div className="space-y-6">
                    {generatedContent && (
                        <Card className="border-primary/30 shadow-lg animate-scale-in">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Draft Preview</CardTitle>
                                <div className="flex gap-2">
                                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleCopy}>
                                        {isCopied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                                    </Button>
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                        <Download className="h-4 w-4" />
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="bg-muted/30 rounded-md p-6 font-serif prose prose-invert max-w-none whitespace-pre-wrap">
                                    {generatedContent}
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    <Card>
                        <CardHeader>
                            <CardTitle>Visual Assets</CardTitle>
                            <CardDescription>Manage imagery for your post.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="border-2 border-dashed border-border rounded-lg p-8 flex flex-col items-center justify-center text-center hover:bg-muted/50 transition-colors cursor-pointer">
                                <ImageIcon className="w-8 h-8 text-muted-foreground mb-2" />
                                <p className="text-xs text-muted-foreground">Upload or Generate Hero Image</p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Export Options</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <Button variant="ghost" className="w-full justify-start">
                                <Send className="w-4 h-4 mr-2" /> Publish to CMS
                            </Button>
                            <Button variant="ghost" className="w-full justify-start">
                                Copy Markdown
                            </Button>
                            <Button variant="ghost" className="w-full justify-start">
                                Export as HTML Email
                            </Button>
                        </CardContent>
                    </Card>
                </div>

            </div>
        </div>
    );
}
