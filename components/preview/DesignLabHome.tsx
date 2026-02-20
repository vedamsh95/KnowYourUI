import React from 'react';
import { TextureConfig } from '../../types';
import { NeoCard, NeoButton } from '../NeoComponents';
import { MousePointer2, Sliders, Code, Download, ChevronRight, Palette, Layers, Box } from 'lucide-react';

interface DesignLabHomeProps {
    config: TextureConfig;
    onNavigate: (id: string) => void;
}

export const DesignLabHome: React.FC<DesignLabHomeProps> = ({ config, onNavigate }) => {

    const steps = [
        {
            icon: <MousePointer2 className="text-blue-400" size={24} />,
            title: "1. Explore",
            description: "Browse the component library using the sidebar. Each component is interactive and responsive.",
            action: "Browse Components",
            target: "buttons"
        },
        {
            icon: <Sliders className="text-purple-400" size={24} />,
            title: "2. Customize",
            description: "Use the Properties Panel on the right to tweak colors, radius, and style variants in real-time.",
            action: "Try Typography",
            target: "typography"
        },
        {
            icon: <Download className="text-green-400" size={24} />,
            title: "3. Export",
            description: "Once you're happy with your theme, click 'Publish' or 'Export' to get the CSS/Tailwind config.",
            action: null,
            target: null
        }
    ];

    const quickLinks = [
        { label: "Buttons", icon: <MousePointer2 size={16} />, id: "buttons", color: "bg-blue-500/10 text-blue-400" },
        { label: "Inputs", icon: <Code size={16} />, id: "inputs", color: "bg-purple-500/10 text-purple-400" },
        { label: "Cards", icon: <Box size={16} />, id: "cards", color: "bg-neo-pink/10 text-neo-pink" },
        { label: "Modals", icon: <Layers size={16} />, id: "modals", color: "bg-yellow-500/10 text-yellow-400" },
    ];

    return (
        <div className="w-full h-full overflow-y-auto bg-[#0c1218] p-8 md:p-12">
            <div className="max-w-5xl mx-auto space-y-16">

                {/* Hero Section */}
                <div className="space-y-6 text-center animate-in fade-in slide-in-from-bottom-8 duration-700">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
                        <Palette size={12} />
                        <span>Welcome to Design Lab</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white">
                        Master Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Design System</span>
                    </h1>
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        This is your playground. Experiment with atomic components, define your visual language, and export production-ready code.
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {steps.map((step, idx) => (
                        <div key={idx} className="group relative">
                            <NeoCard config={config} variant="glass" className="h-full p-8 flex flex-col items-start gap-4 hover:border-blue-500/30 transition-colors">
                                <div className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-300">
                                    {step.icon}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                                    <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
                                </div>
                                {step.action && (
                                    <div className="mt-auto pt-4">
                                        <button
                                            onClick={() => step.target && onNavigate(step.target)}
                                            className="text-sm font-semibold text-white/70 hover:text-white flex items-center gap-2 group-hover:gap-3 transition-all"
                                        >
                                            {step.action} <ChevronRight size={14} />
                                        </button>
                                    </div>
                                )}
                            </NeoCard>
                        </div>
                    ))}
                </div>

                {/* Quick Start */}
                <div className="space-y-8">
                    <div className="flex items-center gap-4">
                        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                        <span className="text-sm font-mono text-slate-500 uppercase tracking-widest">Jump Start</span>
                        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {quickLinks.map((link) => (
                            <button
                                key={link.id}
                                onClick={() => onNavigate(link.id)}
                                className="group flex items-center gap-4 p-4 rounded-xl bg-[#131b24] border border-[#1f2d3b] hover:border-blue-500/30 hover:bg-[#1a2632] transition-all"
                            >
                                <div className={`p-2 rounded-lg ${link.color}`}>
                                    {link.icon}
                                </div>
                                <span className="font-semibold text-slate-300 group-hover:text-white transition-colors">{link.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};
