'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
    LayoutDashboard,
    Briefcase,
    PenTool,
    Code,
    LayoutTemplate,
    Settings,
    Sparkles,
    BookOpen,
    Target,
    Calendar,
    Video,
} from 'lucide-react';

const navItems = [
    { href: '/', label: 'Overview', icon: LayoutDashboard },
    {
        label: 'Strategy Engine',
        icon: Briefcase,
        children: [
            { href: '/strategy/offer-builder', label: 'Offer Builder', icon: Target },
            { href: '/strategy/campaigns', label: 'Campaigns', icon: Calendar },
        ]
    },
    {
        label: 'Content Core',
        icon: PenTool,
        children: [
            { href: '/content/blog-creator', label: 'Blog Creator', icon: BookOpen },
            { href: '/content/prompt-generator', label: 'Prompt Generator', icon: Code },
        ]
    },
    {
        label: 'Web Studio',
        icon: LayoutTemplate,
        children: [
            { href: '/web-studio/replicator', label: 'Video Replicator', icon: Video },
            { href: '/web-studio/design-lab', label: 'Design Lab', icon: Sparkles },
        ]
    },
    { href: '/settings', label: 'Settings', icon: Settings },
];

export function AppSidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 border-r border-border/40 bg-background/50 backdrop-blur-xl h-screen sticky top-0 hidden md:flex flex-col">
            <div className="p-6 flex items-center gap-3">
                <img
                    src="/images/hs-logo.png"
                    alt="HS Solutions"
                    className="w-10 h-10 object-contain"
                />
                <span className="font-bold text-lg font-sans tracking-tight text-accent">HS Solutions</span>
            </div>

            <nav className="flex-1 px-4 space-y-2 py-4">
                {navItems.map((item) => (
                    <div key={item.label}>
                        {item.children ? (
                            <div className="mb-4">
                                <h4 className="px-2 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                                    {item.label}
                                </h4>
                                <div className="space-y-1">
                                    {item.children.map((child) => (
                                        <NavItem
                                            key={child.href}
                                            href={child.href}
                                            icon={child.icon}
                                            label={child.label}
                                            isActive={pathname === child.href}
                                        />
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <NavItem
                                href={item.href}
                                icon={item.icon}
                                label={item.label}
                                isActive={pathname === item.href}
                            />
                        )}
                    </div>
                ))}
            </nav>

            <div className="p-4 border-t border-border/40">
                <div className="flex items-center gap-3 p-2 rounded-lg bg-secondary/50">
                    <div className="w-8 h-8 rounded-full bg-primary/20" />
                    <div className="text-sm">
                        <p className="font-medium">User</p>
                        <p className="text-xs text-muted-foreground">Admin</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}

function NavItem({ href, icon: Icon, label, isActive }: { href: string; icon: any; label: string; isActive: boolean }) {
    return (
        <Link
            href={href}
            className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
            )}
        >
            <Icon className="w-4 h-4" />
            {label}
        </Link>
    );
}
