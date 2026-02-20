import React, { useState, useEffect } from 'react';
import { TextureConfig } from '../../types';
import { ArrowLeft, SlidersHorizontal, Settings2, BookOpen, Code } from 'lucide-react';
import { HandoffData } from '../../data/handoff';
import { InspectorModal } from '../Inspector';

export interface ShowcaseControl {
    type: 'select' | 'slider' | 'toggle' | 'text' | 'number' | 'color';
    key: keyof TextureConfig;
    label: string;
    options?: string[];
    min?: number;
    max?: number;
    step?: number;
    defaultValue?: any;
}

// Reusing global header style logic for consistency
const glassPanelStyle = "bg-white/5 border border-white/10 backdrop-blur-md";


export interface ShowcaseTab {
    id: string;
    label: string;
    icon?: React.ElementType;
}

interface ShowcaseLayoutProps {
    title: string;
    description: string;
    config: TextureConfig;
    isInspectorMode?: boolean;
    handoff?: HandoffData;
    controls: ShowcaseControl[];
    tabs: ShowcaseTab[];
    children: (activeTab: string, config: TextureConfig) => React.ReactNode;
    onBack: () => void;
}

export const ShowcaseLayout: React.FC<ShowcaseLayoutProps> = ({
    title,
    description,
    config,
    isInspectorMode,
    handoff,
    controls,
    tabs,
    children,
    onBack
}) => {
    const [activeTab, setActiveTab] = useState(tabs[0]?.id || '');
    const [localConfig, setLocalConfig] = useState<TextureConfig>(config);
    const [isInspectorOpen, setIsInspectorOpen] = useState(false);

    useEffect(() => {
        setLocalConfig(config);
    }, [config]);

    const handleControlChange = (key: keyof TextureConfig, value: any) => {
        setLocalConfig(prev => ({
            ...prev,
            [key]: value
        }));
    };

    return (
        <div className="flex h-screen font-sans selection:bg-neo-pink selection:text-white overflow-hidden text-white bg-black">

            {/* GLOBAL PREMIUM BACKGROUND (Matches App.tsx) */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900" />
                <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
                <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-neo-purple/20 blur-[120px] rounded-full animate-pulse-slow" />
                <div className="absolute top-[40%] right-[10%] w-[40%] h-[40%] bg-neo-cyan/10 blur-[100px] rounded-full animate-pulse-slow delay-1000" />
            </div>

            {/* Sidebar */}
            <div className="w-80 border-r border-white/10 flex flex-col bg-black/40 backdrop-blur-xl z-20 relative">
                {/* Header */}
                <div className="p-6 border-b border-white/10">
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity mb-6"
                    >
                        <ArrowLeft size={12} />
                        Back to Catalog
                    </button>
                    <h1 className="text-2xl font-bold mb-2">{title}</h1>
                    <p className="text-sm opacity-60 leading-relaxed">
                        {description}
                    </p>
                </div>

                {/* Controls */}
                <div className="p-6 space-y-6 overflow-y-auto custom-scrollbar flex-1">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest opacity-40 mb-4">
                        <SlidersHorizontal size={12} />
                        <span>Controls</span>
                    </div>

                    {controls.map((control) => (
                        <div key={control.key as string} className="flex flex-col gap-1 min-w-[100px]">
                            <label className="text-[9px] font-bold uppercase tracking-wider opacity-60">
                                {control.label}
                            </label>

                            {control.type === 'select' && (
                                <select
                                    value={localConfig[control.key] as string}
                                    onChange={(e) => handleControlChange(control.key, e.target.value)}
                                    className="bg-black/10 border border-white/10 rounded px-1.5 py-0.5 text-xs font-medium outline-none focus:border-current transition-colors"
                                >
                                    {control.options?.map(opt => (
                                        <option key={opt} value={opt}>{opt}</option>
                                    ))}
                                </select>
                            )}

                            {control.type === 'slider' && (
                                <div className="flex items-center gap-2">
                                    <input
                                        type="range"
                                        min={control.min}
                                        max={control.max}
                                        step={control.step || 1}
                                        value={localConfig[control.key] as number}
                                        onChange={(e) => handleControlChange(control.key, Number(e.target.value))}
                                        className="w-16 accent-current"
                                    />
                                    <span className="text-[10px] font-mono opacity-80 w-4">
                                        {localConfig[control.key] as number}
                                    </span>
                                </div>
                            )}

                            {control.type === 'toggle' && (
                                <button
                                    onClick={() => handleControlChange(control.key, !localConfig[control.key])}
                                    className={`
                                        w-8 h-4 rounded-full relative transition-colors duration-200
                                        ${localConfig[control.key] ? 'bg-current' : 'bg-black/20'}
                                    `}
                                >
                                    <div className={`
                                        absolute top-0.5 w-3 h-3 rounded-full bg-white transition-transform duration-200 shadow-sm
                                        ${localConfig[control.key] ? 'left-[calc(100%-0.875rem)]' : 'left-0.5'}
                                    `} />
                                </button>
                            )}

                            {control.type === 'text' && (
                                <input
                                    type="text"
                                    value={localConfig[control.key] as string || ''}
                                    onChange={(e) => handleControlChange(control.key, e.target.value)}
                                    className="bg-black/10 border border-white/10 rounded px-1.5 py-0.5 text-xs font-medium outline-none focus:border-current transition-colors w-full"
                                />
                            )}

                            {control.type === 'number' && (
                                <input
                                    type="number"
                                    min={control.min}
                                    max={control.max}
                                    step={control.step}
                                    value={localConfig[control.key] as number || 0}
                                    onChange={(e) => handleControlChange(control.key, Number(e.target.value))}
                                    className="bg-black/10 border border-white/10 rounded px-1.5 py-0.5 text-xs font-medium outline-none focus:border-current transition-colors w-16"
                                />
                            )}

                            {control.type === 'color' && (
                                <div className="flex items-center gap-2">
                                    <input
                                        type="color"
                                        value={localConfig[control.key] as string}
                                        onChange={(e) => handleControlChange(control.key, e.target.value)}
                                        className="w-6 h-6 rounded cursor-pointer bg-transparent border-none"
                                    />
                                    <span className="text-[10px] font-mono opacity-60">
                                        {localConfig[control.key] as string}
                                    </span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Footer / Inspector */}
                {isInspectorMode && (
                    <div className="p-4 border-t border-white/10">
                        <button
                            onClick={() => setIsInspectorOpen(true)}
                            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 group"
                        >
                            <Code size={14} className="opacity-60 group-hover:opacity-100" />
                            <span>View Specs</span>
                        </button>
                    </div>
                )}
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-full overflow-hidden relative z-10 bg-transparent">
                {/* Top Bar with Tabs - Integrated into header bottom */}
                <div className="border-b border-white/10 bg-white/5 backdrop-blur-md px-6 md:px-12 flex items-center gap-1 overflow-x-auto hide-scrollbar z-20">
                    {tabs.map(tab => {
                        const Icon = tab.icon;
                        const isActive = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`
                                    flex items-center gap-2 px-4 py-4 font-bold text-xs uppercase tracking-widest relative transition-all duration-300
                                    ${isActive ? 'opacity-100' : 'opacity-40 hover:opacity-70'}
                                `}
                            >
                                {Icon && <Icon className="w-3 h-3" />}
                                {tab.label}
                                {isActive && (
                                    <div
                                        className="absolute bottom-0 left-0 w-full h-[2px] bg-current transform scale-x-100 transition-transform duration-300"
                                        style={{ backgroundColor: localConfig.colors.primary }}
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto p-6 md:p-12 relative z-10">
                    <div className="max-w-7xl mx-auto">
                        {children(activeTab, localConfig)}
                    </div>
                </div>
            </div>

            {/* Inspector Modal */}
            {isInspectorMode && handoff && isInspectorOpen && (
                <InspectorModal
                    onClose={() => setIsInspectorOpen(false)}
                    config={localConfig}
                    handoff={handoff}
                />
            )}
        </div>
    );
};
