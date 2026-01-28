'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { Wand2, Copy, Save, Loader2, Check } from "lucide-react";

export default function PromptGeneratorPage() {
    const [goal, setGoal] = useState("");
    const [audience, setAudience] = useState("");
    const [context, setContext] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedPrompt, setGeneratedPrompt] = useState("");
    const [isCopied, setIsCopied] = useState(false);

    const handleGenerate = async () => {
        if (!goal) return alert("Please define a primary goal.");
        setIsGenerating(true);
        try {
            const response = await fetch("/api/generate-content", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    topic: goal,
                    audience,
                    tone: "Technical & Precise",
                    context,
                    type: "prompt"
                })
            });

            if (!response.ok) throw new Error("Failed to generate prompt");

            const data = await response.json();
            setGeneratedPrompt(data.content);
        } catch (error) {
            console.error("Error generating prompt:", error);
            setGeneratedPrompt("Error: Could not generate prompt. Please try again.");
        } finally {
            setIsGenerating(false);
        }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(generatedPrompt);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };

    return (
        <div className="p-8 max-w-4xl mx-auto space-y-8 animate-fade-in font-body">

            <header className="space-y-2">
                <h1 className="text-3xl font-bold font-sans tracking-tight">Professional Prompt Generator</h1>
                <p className="text-muted-foreground">Force-multiply your AI results using the C.R.A.F.T. framework.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Input Section */}
                <div className="space-y-6">
                    <Card className="glass-panel border-primary/20">
                        <CardHeader>
                            <CardTitle>Define Your Request</CardTitle>
                            <CardDescription>What do you want the AI to achieve?</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="goal">Primary Goal</Label>
                                <Input
                                    id="goal"
                                    placeholder="e.g. Write a sales email sequence"
                                    value={goal}
                                    onChange={(e) => setGoal(e.target.value)}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="audience">Target Audience</Label>
                                <Input
                                    id="audience"
                                    placeholder="e.g. Cold leads in SaaS"
                                    value={audience}
                                    onChange={(e) => setAudience(e.target.value)}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="context">Context & Constraints</Label>
                                <Textarea
                                    id="context"
                                    placeholder="Provide background info, required tone (e.g. Hormozi-style), or specific format requirements..."
                                    className="min-h-[150px]"
                                    value={context}
                                    onChange={(e) => setContext(e.target.value)}
                                />
                            </div>

                            <Button
                                className="w-full bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25"
                                onClick={handleGenerate}
                                disabled={isGenerating}
                            >
                                {isGenerating ? (
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                ) : (
                                    <Wand2 className="w-4 h-4 mr-2" />
                                )}
                                {isGenerating ? "Crafting..." : "Craft Perfect Prompt"}
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                {/* Output Section */}
                <div className="space-y-6">
                    <Card className="h-full flex flex-col bg-secondary/20 border-dashed">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>Generated Prompt</CardTitle>
                                <div className="flex gap-2">
                                    <Button size="icon" variant="ghost" title="Copy to Clipboard" onClick={handleCopy}>
                                        {isCopied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                                    </Button>
                                    <Button size="icon" variant="ghost" title="Save to Library">
                                        <Save className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>
                            <CardDescription>C.R.A.F.T. structured output will appear here.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <div className="w-full h-full min-h-[300px] rounded-md bg-background/50 border border-border p-4 text-sm text-muted-foreground font-mono whitespace-pre-wrap">
                                {generatedPrompt || "// Your professional prompt will be generated here..."}
                            </div>
                        </CardContent>
                    </Card>
                </div>

            </div>
        </div>
    );
}
