import React from 'react';
import { User, Bell, Shield, Database, HelpCircle, LogOut, ChevronRight, Globe, Moon } from 'lucide-react';

interface SettingsItem {
    icon: React.ElementType;
    label: string;
    value?: string;
    color?: string;
}

interface SettingsSection {
    title: string;
    items: SettingsItem[];
}

export const Settings: React.FC = () => {
    const sections: SettingsSection[] = [
        {
            title: 'Preferences',
            items: [
                { icon: Globe, label: 'Units', value: 'Imperial (lbs, in)', color: 'text-primary-blue' },
                { icon: Moon, label: 'Appearance', value: 'Dark Mode', color: 'text-primary-gold' },
                { icon: Bell, label: 'Notifications', value: 'On', color: 'text-primary-blue' },
            ]
        },
        {
            title: 'Data & Privacy',
            items: [
                { icon: Shield, label: 'Privacy Policy', color: 'text-slate-400' },
                { icon: Database, label: 'Manage Local Data', color: 'text-slate-400' },
            ]
        },
        {
            title: 'Support',
            items: [
                { icon: HelpCircle, label: 'Help Center', color: 'text-slate-400' },
            ]
        }
    ];

    return (
        <div className="flex flex-col gap-8 pb-32 pt-6 px-6">
            {/* Profile Header */}
            <header className="flex flex-col items-center gap-4 py-6">
                <div className="relative">
                    <div className="h-24 w-24 rounded-full bg-gradient-to-tr from-primary-blue to-primary-gold p-[2px] shadow-[0_0_20px_rgba(229,193,0,0.3)]">
                        <div className="h-full w-full rounded-full bg-slate-900 flex items-center justify-center border-2 border-slate-900">
                            <User size={48} className="text-primary-gold" />
                        </div>
                    </div>
                    <div className="absolute -bottom-1 -right-1 bg-primary-gold text-black text-[10px] font-bold px-2 py-0.5 rounded-full border-2 border-slate-900">
                        PRO
                    </div>
                </div>
                <div className="text-center">
                    <h2 className="text-xl font-bold text-white">John Doe</h2>
                    <p className="text-xs text-slate-500 font-medium">Austin, Texas • Angler since 2024</p>
                </div>
                <div className="flex gap-4 mt-2">
                    <div className="glass px-4 py-2 rounded-xl flex flex-col items-center">
                        <span className="text-lg font-bold text-white">42</span>
                        <span className="text-[10px] text-slate-500 font-bold uppercase">Catches</span>
                    </div>
                    <div className="glass px-4 py-2 rounded-xl flex flex-col items-center">
                        <span className="text-lg font-bold text-white">12</span>
                        <span className="text-[10px] text-slate-500 font-bold uppercase">Spots</span>
                    </div>
                </div>
            </header>

            {/* Settings Grid */}
            <div className="flex flex-col gap-8">
                {sections.map(section => (
                    <div key={section.title} className="flex flex-col gap-3">
                        <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[2px] ml-1">{section.title}</h3>
                        <div className="flex flex-col gap-2">
                            {section.items.map(item => (
                                <button
                                    key={item.label}
                                    className="glass group flex items-center justify-between p-4 rounded-2xl border-white/5 hover:bg-white/5 transition-all text-left"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`p-2 rounded-xl bg-white/5 ${item.color || 'text-slate-500'}`}>
                                            <item.icon size={18} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-white group-hover:text-gold transition-colors">{item.label}</p>
                                            {item.value && <p className="text-[10px] text-slate-500 font-medium">{item.value}</p>}
                                        </div>
                                    </div>
                                    <ChevronRight size={16} className="text-slate-700 group-hover:text-white transition-colors" />
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Logout */}
            <button className="flex items-center justify-center gap-2 py-4 text-red-500 font-bold text-sm hover:opacity-80 transition-opacity">
                <LogOut size={18} />
                SIGN OUT
            </button>

            <div className="text-center py-4">
                <p className="text-[10px] text-slate-700 font-bold uppercase tracking-widest">Pelagic Heaven v1.0.0</p>
            </div>
        </div>
    );
};
