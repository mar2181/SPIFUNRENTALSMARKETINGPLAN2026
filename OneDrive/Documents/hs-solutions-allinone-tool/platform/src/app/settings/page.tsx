import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings as SettingsIcon, User, Bell, Lock, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SettingsPage() {
    return (
        <div className="p-8 max-w-4xl mx-auto space-y-8 animate-fade-in font-body">
            <header className="space-y-2">
                <h1 className="text-3xl font-bold font-sans tracking-tight flex items-center gap-3">
                    <SettingsIcon className="w-8 h-8 text-accent" />
                    Settings
                </h1>
                <p className="text-muted-foreground">Manage your HS Solutions configuration and account.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <aside className="space-y-2">
                    <Button variant="ghost" className="w-full justify-start text-accent bg-accent/10">
                        <User className="w-4 h-4 mr-2" /> Profile
                    </Button>
                    <Button variant="ghost" className="w-full justify-start">
                        <Palette className="w-4 h-4 mr-2" /> Appearance
                    </Button>
                    <Button variant="ghost" className="w-full justify-start">
                        <Bell className="w-4 h-4 mr-2" /> Notifications
                    </Button>
                    <Button variant="ghost" className="w-full justify-start">
                        <Lock className="w-4 h-4 mr-2" /> Security
                    </Button>
                </aside>

                <main className="md:col-span-2 space-y-6">
                    <Card className="glass-panel border-primary/20">
                        <CardHeader>
                            <CardTitle>Agency Profile</CardTitle>
                            <CardDescription>Update your agency details and branding.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="agency-name">Agency Name</Label>
                                <Input id="agency-name" defaultValue="HS Solutions" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Administrative Email</Label>
                                <Input id="email" type="email" defaultValue="admin@hssolutions.com" />
                            </div>
                            <div className="pt-4">
                                <Button className="bg-primary hover:bg-primary/90 text-white">
                                    Save Changes
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-red-500/20 bg-red-500/5">
                        <CardHeader>
                            <CardTitle className="text-red-400">Danger Zone</CardTitle>
                            <CardDescription>Irreversible actions for your workspace.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Button variant="destructive" className="bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20">
                                Delete Workspace
                            </Button>
                        </CardContent>
                    </Card>
                </main>
            </div>
        </div>
    );
}
