"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
    Target,
    AlertTriangle,
    Lightbulb,
    DollarSign,
    Clock,
    Gift,
    Shield,
    ArrowRight,
    ArrowLeft,
    Sparkles,
    Check,
    Loader2
} from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const steps = [
    { id: 0, title: "Market Audit", icon: Sparkles, description: "Vet your niche & urgency" },
    { id: 1, title: "Dream Outcome", icon: Target, description: "Define the ultimate transformation" },
    { id: 2, title: "Obstacles", icon: AlertTriangle, description: "Identify what's stopped them before" },
    { id: 3, title: "Value Stack", icon: Lightbulb, description: "Convert obstacles into solutions" },
    { id: 4, title: "Pricing Engine", icon: DollarSign, description: "Set value-based premium rates" },
    { id: 5, title: "Psychological Triggers", icon: Clock, description: "Scarcity & Urgency audit" },
    { id: 6, title: "Bonus Bribe", icon: Gift, description: "Irresistible additions" },
    { id: 7, title: "God-Mode Guarantee", icon: Shield, description: "Remove risk & name it" },
];

export default function OfferBuilderPage() {
    const [currentStep, setCurrentStep] = useState(0);
    const [isSaving, setIsSaving] = useState(false);
    const [saveSuccess, setSaveSuccess] = useState(false);
    const [formData, setFormData] = useState({
        niche: "",
        marketPain: "medium", // low, medium, high
        buyingPower: "medium", // low, medium, high
        dreamOutcome: "",
        obstacles: ["", "", ""],
        solutions: ["", "", ""],
        price: "",
        timeToResult: "30 days",
        effortLevel: "medium",
        scarcity: "",
        urgency: "",
        bonuses: ["", ""],
        guaranteeType: "unconditional",
        guaranteeDetails: "",
        offerName: "",
    });

    const updateFormData = (field: string, value: string | string[]) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const updateArrayField = (field: string, index: number, value: string) => {
        const newArray = [...(formData[field as keyof typeof formData] as string[])];
        newArray[index] = value;
        updateFormData(field, newArray);
    };

    const calculateValueScore = () => {
        let multipliers = 1;
        if (formData.marketPain === "high") multipliers *= 1.5;
        if (formData.buyingPower === "high") multipliers *= 1.2;

        let score = 0;
        if (formData.dreamOutcome) score += 20;
        if (formData.obstacles.filter(o => o).length >= 3) score += 20;
        if (formData.solutions.filter(s => s).length >= 3) score += 20;
        if (formData.price && parseInt(formData.price.replace(/,/g, '')) > 2000) score += 10;
        if (formData.scarcity && formData.urgency) score += 15;
        if (formData.guaranteeDetails) score += 15;

        return Math.min(100, Math.floor(score * multipliers));
    };

    const valueScore = calculateValueScore();

    const handleSaveOffer = async () => {
        setIsSaving(true);
        try {
            await addDoc(collection(db, "offers"), {
                ...formData,
                valueScore,
                createdAt: serverTimestamp(),
            });
            setSaveSuccess(true);
            setTimeout(() => setSaveSuccess(false), 5000);
        } catch (error) {
            console.error("Error saving offer:", error);
            alert("Failed to save offer. Please check console for details.");
        } finally {
            setIsSaving(false);
        }
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 0:
                return (
                    <div className="space-y-6">
                        <div className="space-y-4">
                            <Label className="text-lg">Step 0: Market Audit Questionnaire</Label>
                            <p className="text-sm text-muted-foreground">Before we build, we must ensure your market can sustain a $100M offer.</p>
                        </div>

                        <div className="space-y-3">
                            <Label>How much pain is your target market in? (Urgency)</Label>
                            <div className="grid grid-cols-3 gap-3">
                                {["low", "medium", "high"].map((level) => (
                                    <button
                                        key={level}
                                        onClick={() => updateFormData("marketPain", level)}
                                        className={`p-4 rounded-xl border-2 transition-all capitalize ${formData.marketPain === level
                                            ? "bg-accent/20 border-accent text-accent"
                                            : "border-border hover:border-accent/30"}`}
                                    >
                                        {level}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-3">
                            <Label>Do they have the money to pay for a premium solution?</Label>
                            <div className="grid grid-cols-3 gap-3">
                                {["low", "medium", "high"].map((level) => (
                                    <button
                                        key={level}
                                        onClick={() => updateFormData("buyingPower", level)}
                                        className={`p-4 rounded-xl border-2 transition-all capitalize ${formData.buyingPower === level
                                            ? "bg-blue-500/20 border-blue-500 text-blue-400"
                                            : "border-border hover:border-blue-500/30"}`}
                                    >
                                        {level}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-2 pt-4">
                            <Label htmlFor="niche">Specific Niche Description</Label>
                            <Input
                                id="niche"
                                placeholder="e.g. Agency owners doing $10k-$30k/mo who are burnt out"
                                value={formData.niche}
                                onChange={(e) => updateFormData("niche", e.target.value)}
                                className="h-12"
                            />
                        </div>
                    </div>
                );
            case 1:
                return (
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="niche">Target Niche</Label>
                            <Input
                                id="niche"
                                placeholder="e.g., Real estate agents in Texas earning $50k-$150k"
                                value={formData.niche}
                                onChange={(e) => updateFormData("niche", e.target.value)}
                            />
                            <p className="text-xs text-muted-foreground">Focus on a specific, underserved, and affluent market with high urgency.</p>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="dreamOutcome">Dream Outcome</Label>
                            <Textarea
                                id="dreamOutcome"
                                placeholder="What is the ultimate transformation your client desires? e.g., 'Close 10 deals per month without cold calling'"
                                value={formData.dreamOutcome}
                                onChange={(e) => updateFormData("dreamOutcome", e.target.value)}
                                className="min-h-[120px]"
                            />
                            <p className="text-xs text-muted-foreground">The more specific and desirable, the higher the perceived value.</p>
                        </div>
                    </div>
                );

            case 2:
                return (
                    <div className="space-y-6">
                        <p className="text-sm text-muted-foreground">List the main obstacles preventing your clients from achieving their dream outcome:</p>
                        {formData.obstacles.map((obstacle, index) => (
                            <div key={index} className="space-y-2">
                                <Label htmlFor={`obstacle-${index}`}>Obstacle {index + 1}</Label>
                                <Input
                                    id={`obstacle-${index}`}
                                    placeholder={`e.g., "Don't know how to generate leads online"`}
                                    value={obstacle}
                                    onChange={(e) => updateArrayField("obstacles", index, e.target.value)}
                                />
                            </div>
                        ))}
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateFormData("obstacles", [...formData.obstacles, ""])}
                        >
                            + Add Another Obstacle
                        </Button>
                    </div>
                );

            case 3:
                return (
                    <div className="space-y-6">
                        <p className="text-sm text-muted-foreground">For each obstacle, create a solution. This becomes your value stack:</p>
                        {formData.solutions.map((solution, index) => (
                            <div key={index} className="space-y-2">
                                <Label htmlFor={`solution-${index}`}>Solution {index + 1}</Label>
                                <Input
                                    id={`solution-${index}`}
                                    placeholder={`e.g., "Done-for-you Facebook ads funnel"`}
                                    value={solution}
                                    onChange={(e) => updateArrayField("solutions", index, e.target.value)}
                                />
                            </div>
                        ))}
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateFormData("solutions", [...formData.solutions, ""])}
                        >
                            + Add Another Solution
                        </Button>
                    </div>
                );

            case 4:
                return (
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="price">Price Point</Label>
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input
                                    id="price"
                                    type="text"
                                    placeholder="e.g., 5,000"
                                    value={formData.price}
                                    onChange={(e) => updateFormData("price", e.target.value)}
                                    className="pl-10"
                                />
                            </div>
                            <p className="text-xs text-muted-foreground">Price based on the value of the transformation, not the cost of delivery.</p>
                        </div>
                        <div className="p-4 bg-accent/10 rounded-lg border border-accent/30">
                            <h4 className="font-semibold text-accent mb-2">💡 Pricing Tip</h4>
                            <p className="text-sm text-muted-foreground">
                                If your dream outcome is worth $100k to the client, a $5k-$10k price is a no-brainer.
                                Focus on the ROI, not the cost.
                            </p>
                        </div>
                    </div>
                );

            case 5:
                return (
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="scarcity">Scarcity (Limited Quantity)</Label>
                            <Input
                                id="scarcity"
                                placeholder="e.g., Only 5 spots available this month"
                                value={formData.scarcity}
                                onChange={(e) => updateFormData("scarcity", e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="urgency">Urgency (Limited Time)</Label>
                            <Input
                                id="urgency"
                                placeholder="e.g., Offer expires in 48 hours"
                                value={formData.urgency}
                                onChange={(e) => updateFormData("urgency", e.target.value)}
                            />
                        </div>
                        <div className="p-4 bg-blue-500/10 rounded-lg border border-blue-500/30">
                            <p className="text-sm text-blue-300">
                                Scarcity and urgency must be <strong>real</strong>. False scarcity destroys trust.
                            </p>
                        </div>
                    </div>
                );

            case 6:
                return (
                    <div className="space-y-6">
                        <p className="text-sm text-muted-foreground">Add high-value, low-cost bonuses that solve secondary problems:</p>
                        {formData.bonuses.map((bonus, index) => (
                            <div key={index} className="space-y-2">
                                <Label htmlFor={`bonus-${index}`}>Bonus {index + 1}</Label>
                                <Input
                                    id={`bonus-${index}`}
                                    placeholder={`e.g., "Free CRM setup ($500 value)"`}
                                    value={bonus}
                                    onChange={(e) => updateArrayField("bonuses", index, e.target.value)}
                                />
                            </div>
                        ))}
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateFormData("bonuses", [...formData.bonuses, ""])}
                        >
                            + Add Another Bonus
                        </Button>
                    </div>
                );

            case 7:
                return (
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <Label>Guarantee Type</Label>
                            <div className="grid grid-cols-3 gap-3">
                                {["unconditional", "conditional", "anti"].map((type) => (
                                    <button
                                        key={type}
                                        onClick={() => updateFormData("guaranteeType", type)}
                                        className={`p-3 rounded-lg border text-sm font-medium transition-all ${formData.guaranteeType === type
                                            ? "bg-accent/20 border-accent text-accent"
                                            : "border-border hover:border-accent/50"
                                            }`}
                                    >
                                        {type === "unconditional" && "Money Back"}
                                        {type === "conditional" && "Results-Based"}
                                        {type === "anti" && "Performance"}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="guaranteeDetails">Guarantee Details</Label>
                            <Textarea
                                id="guaranteeDetails"
                                placeholder="e.g., If you don't close at least 3 deals in 90 days, we'll work with you for free until you do."
                                value={formData.guaranteeDetails}
                                onChange={(e) => updateFormData("guaranteeDetails", e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="offerName">Offer Name</Label>
                            <Input
                                id="offerName"
                                placeholder="e.g., The Realtor Revenue Accelerator"
                                value={formData.offerName}
                                onChange={(e) => updateFormData("offerName", e.target.value)}
                            />
                            <p className="text-xs text-muted-foreground">Use the Magic Naming Formula: "The [Niche] [Outcome] [Accelerator/System/Method]"</p>
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen p-6 md:p-10">
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Header */}
                <div className="space-y-2">
                    <h1 className="text-3xl md:text-4xl font-bold">$100M Offer Builder</h1>
                    <p className="text-muted-foreground">
                        Create an irresistible Grand Slam Offer using Alex Hormozi's Value Equation
                    </p>
                </div>

                {/* Value Score */}
                <Card className="bg-gradient-to-r from-accent/10 to-accent/5 border-accent/30">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Offer Value Score</p>
                                <p className="text-3xl font-bold text-accent">{valueScore}%</p>
                            </div>
                            <div className="flex-1 ml-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="text-center">
                                    <p className="text-[10px] uppercase text-muted-foreground">Dream Outcome</p>
                                    <p className={`text-lg font-bold ${formData.dreamOutcome ? "text-green-400" : "text-muted-foreground"}`}>
                                        {formData.dreamOutcome ? "10/10" : "0/10"}
                                    </p>
                                </div>
                                <div className="text-center">
                                    <p className="text-[10px] uppercase text-muted-foreground">Likelihood</p>
                                    <p className={`text-lg font-bold ${formData.guaranteeDetails ? "text-green-400" : "text-muted-foreground"}`}>
                                        {formData.guaranteeDetails ? "10/10" : "5/10"}
                                    </p>
                                </div>
                                <div className="text-center">
                                    <p className="text-[10px] uppercase text-muted-foreground">Time Delay</p>
                                    <p className={`text-lg font-bold ${formData.marketPain === 'high' ? "text-green-400" : "text-yellow-400"}`}>
                                        {formData.marketPain === 'high' ? "Low" : "Med"}
                                    </p>
                                </div>
                                <div className="text-center">
                                    <p className="text-[10px] uppercase text-muted-foreground">Effort</p>
                                    <p className={`text-lg font-bold ${formData.solutions.filter(s => s).length >= 3 ? "text-green-400" : "text-yellow-400"}`}>
                                        {formData.solutions.filter(s => s).length >= 3 ? "Minimal" : "High"}
                                    </p>
                                </div>
                            </div>
                            <div className="w-24 h-24 relative">
                                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                                    <circle
                                        cx="50"
                                        cy="50"
                                        r="40"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="8"
                                        className="text-border"
                                    />
                                    <circle
                                        cx="50"
                                        cy="50"
                                        r="40"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="8"
                                        strokeDasharray={`${valueScore * 2.51} 251`}
                                        className="text-accent transition-all duration-500"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-xl font-bold text-accent">{valueScore}%</span>
                                    <span className="text-[8px] uppercase text-muted-foreground">Value</span>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Progress Steps */}
                <div className="flex items-center justify-between overflow-x-auto pb-2">
                    {steps.map((step, index) => (
                        <div key={step.id} className="flex items-center">
                            <button
                                onClick={() => setCurrentStep(step.id)}
                                className={`flex flex-col items-center gap-2 p-2 rounded-lg transition-all ${currentStep === step.id
                                    ? "text-accent"
                                    : currentStep > step.id
                                        ? "text-green-400"
                                        : "text-muted-foreground"
                                    }`}
                            >
                                <div
                                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${currentStep === step.id
                                        ? "border-accent bg-accent/20"
                                        : currentStep > step.id
                                            ? "border-green-400 bg-green-400/20"
                                            : "border-border"
                                        }`}
                                >
                                    {currentStep > step.id ? (
                                        <Check className="w-5 h-5" />
                                    ) : (
                                        <step.icon className="w-5 h-5" />
                                    )}
                                </div>
                                <span className="text-xs font-medium hidden md:block">{step.title}</span>
                            </button>
                            {index < steps.length - 1 && (
                                <div
                                    className={`w-8 h-0.5 mx-1 ${currentStep > step.id ? "bg-green-400" : "bg-border"
                                        }`}
                                />
                            )}
                        </div>
                    ))}
                </div>

                {/* Step Content */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            {(() => {
                                const stepIndex = steps.findIndex(s => s.id === currentStep);
                                const StepIcon = steps[stepIndex].icon;
                                return <StepIcon className="w-6 h-6 text-accent" />;
                            })()}
                            <div>
                                <CardTitle>Step {currentStep}: {steps.find(s => s.id === currentStep)?.title}</CardTitle>
                                <CardDescription>{steps.find(s => s.id === currentStep)?.description}</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {renderStepContent()}
                    </CardContent>
                </Card>

                {/* Navigation Buttons */}
                <div className="flex justify-between pb-20">
                    <Button
                        variant="outline"
                        onClick={() => setCurrentStep(prev => steps[steps.findIndex(s => s.id === prev) - 1]?.id ?? prev)}
                        disabled={currentStep === steps[0].id}
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Previous
                    </Button>
                    {currentStep < 7 ? (
                        <Button
                            onClick={() => setCurrentStep(prev => steps[steps.findIndex(s => s.id === prev) + 1]?.id ?? prev)}
                            className="bg-accent text-accent-foreground hover:bg-accent/90"
                        >
                            Next Step
                            <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                    ) : (
                        <div className="flex flex-col items-end gap-2">
                            {saveSuccess && (
                                <span className="text-green-400 text-sm font-medium flex items-center gap-1">
                                    <Check className="w-4 h-4" /> Offer Saved Successfully!
                                </span>
                            )}
                            <Button
                                onClick={handleSaveOffer}
                                disabled={isSaving || !formData.offerName}
                                className="bg-green-500 hover:bg-green-600 text-white min-w-[160px]"
                            >
                                {isSaving ? (
                                    <>
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        <Check className="w-4 h-4 mr-2" />
                                        Complete & Save Offer
                                    </>
                                )}
                            </Button>
                            {!formData.offerName && (
                                <span className="text-[10px] text-muted-foreground italic">
                                    Give your offer a name in Step 7 to save
                                </span>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
