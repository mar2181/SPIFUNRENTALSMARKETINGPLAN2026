"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Plus,
    Target,
    Users,
    TrendingUp,
    Calendar,
    MoreVertical,
    Edit,
    Trash2,
    Eye
} from "lucide-react";

interface Campaign {
    id: string;
    name: string;
    status: "draft" | "active" | "completed";
    leads: number;
    conversions: number;
    startDate: string;
    offer: string;
}

const mockCampaigns: Campaign[] = [
    {
        id: "1",
        name: "Q1 Realtor Accelerator Launch",
        status: "active",
        leads: 247,
        conversions: 18,
        startDate: "2026-01-15",
        offer: "The Realtor Revenue Accelerator",
    },
    {
        id: "2",
        name: "ITIN Mortgage Outreach",
        status: "active",
        leads: 156,
        conversions: 12,
        startDate: "2026-01-20",
        offer: "ITIN Home Ownership Program",
    },
    {
        id: "3",
        name: "Industrial Export Campaign",
        status: "draft",
        leads: 0,
        conversions: 0,
        startDate: "2026-02-01",
        offer: "Export Logistics Solution",
    },
];

export default function CampaignsPage() {
    const [campaigns, setCampaigns] = useState<Campaign[]>(mockCampaigns);
    const [showNewCampaign, setShowNewCampaign] = useState(false);
    const [newCampaignName, setNewCampaignName] = useState("");

    const getStatusStyles = (status: Campaign["status"]) => {
        switch (status) {
            case "active":
                return "bg-green-500/20 text-green-400 border-green-500/30";
            case "draft":
                return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
            case "completed":
                return "bg-blue-500/20 text-blue-400 border-blue-500/30";
        }
    };

    const totalLeads = campaigns.reduce((acc, c) => acc + c.leads, 0);
    const totalConversions = campaigns.reduce((acc, c) => acc + c.conversions, 0);
    const conversionRate = totalLeads > 0 ? ((totalConversions / totalLeads) * 100).toFixed(1) : "0";

    const handleCreateCampaign = () => {
        if (!newCampaignName.trim()) return;
        const newCampaign: Campaign = {
            id: Date.now().toString(),
            name: newCampaignName,
            status: "draft",
            leads: 0,
            conversions: 0,
            startDate: new Date().toISOString().split("T")[0],
            offer: "New Offer",
        };
        setCampaigns([newCampaign, ...campaigns]);
        setNewCampaignName("");
        setShowNewCampaign(false);
    };

    return (
        <div className="min-h-screen p-6 md:p-10">
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="space-y-2">
                        <h1 className="text-3xl md:text-4xl font-bold">Campaign Planner</h1>
                        <p className="text-muted-foreground">
                            Plan, launch, and track your marketing campaigns
                        </p>
                    </div>
                    <Button
                        onClick={() => setShowNewCampaign(true)}
                        className="bg-accent text-accent-foreground hover:bg-accent/90"
                    >
                        <Plus className="w-4 h-4 mr-2" />
                        New Campaign
                    </Button>
                </div>

                {/* Stats Overview */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Card className="bg-gradient-to-br from-accent/10 to-transparent border-accent/30">
                        <CardContent className="p-6">
                            <div className="flex items-center gap-4">
                                <div className="p-3 rounded-lg bg-accent/20">
                                    <Target className="w-6 h-6 text-accent" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Active Campaigns</p>
                                    <p className="text-2xl font-bold">{campaigns.filter(c => c.status === "active").length}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center gap-4">
                                <div className="p-3 rounded-lg bg-blue-500/20">
                                    <Users className="w-6 h-6 text-blue-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Total Leads</p>
                                    <p className="text-2xl font-bold">{totalLeads}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center gap-4">
                                <div className="p-3 rounded-lg bg-green-500/20">
                                    <TrendingUp className="w-6 h-6 text-green-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Conversions</p>
                                    <p className="text-2xl font-bold">{totalConversions}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center gap-4">
                                <div className="p-3 rounded-lg bg-purple-500/20">
                                    <TrendingUp className="w-6 h-6 text-purple-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Conversion Rate</p>
                                    <p className="text-2xl font-bold">{conversionRate}%</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* New Campaign Form */}
                {showNewCampaign && (
                    <Card className="border-accent/50">
                        <CardHeader>
                            <CardTitle>Create New Campaign</CardTitle>
                            <CardDescription>Start a new marketing campaign</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="campaignName">Campaign Name</Label>
                                <Input
                                    id="campaignName"
                                    placeholder="e.g., Q2 Product Launch"
                                    value={newCampaignName}
                                    onChange={(e) => setNewCampaignName(e.target.value)}
                                />
                            </div>
                            <div className="flex gap-3">
                                <Button onClick={handleCreateCampaign} className="bg-accent hover:bg-accent/90">
                                    Create Campaign
                                </Button>
                                <Button variant="outline" onClick={() => setShowNewCampaign(false)}>
                                    Cancel
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Campaigns List */}
                <div className="space-y-4">
                    <h2 className="text-xl font-semibold">Your Campaigns</h2>
                    <div className="grid gap-4">
                        {campaigns.map((campaign) => (
                            <Card key={campaign.id} className="hover:border-accent/30 transition-colors">
                                <CardContent className="p-6">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-3">
                                                <h3 className="font-semibold text-lg">{campaign.name}</h3>
                                                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusStyles(campaign.status)}`}>
                                                    {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                                                </span>
                                            </div>
                                            <p className="text-sm text-muted-foreground">
                                                Offer: {campaign.offer}
                                            </p>
                                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="w-4 h-4" />
                                                    {campaign.startDate}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Users className="w-4 h-4" />
                                                    {campaign.leads} leads
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <TrendingUp className="w-4 h-4" />
                                                    {campaign.conversions} conversions
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Button variant="outline" size="sm">
                                                <Eye className="w-4 h-4 mr-1" />
                                                View
                                            </Button>
                                            <Button variant="outline" size="sm">
                                                <Edit className="w-4 h-4 mr-1" />
                                                Edit
                                            </Button>
                                            <Button variant="outline" size="sm" className="text-red-400 hover:text-red-300">
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
