import React from 'react';
import { TextureConfig, Tier, PreviewProps } from '../types';
import { ComponentMatrix } from './layouts/ComponentMatrix';
import { ArrowLeft, ArrowRight, Monitor } from 'lucide-react';

export const UnifiedPreview: React.FC<PreviewProps> = ({
    config,
    activeTier = 'basic',
    onTierChange,
    onNavigate,
    isInspectorMode
}) => {
    return (
        <div className="flex flex-col h-full relative overflow-hidden">
            <div className="relative z-10 h-full flex flex-col">
                <div className="flex-1 overflow-y-auto">
                    {/* --- HERO SECTION --- */}
                    <div className="flex flex-col items-center text-center space-y-6 pt-16 mb-16 relative z-10">
                        <div className="inline-flex items-center justify-center p-2 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
                            <span className="px-3 py-1 bg-neo-pink text-white text-[10px] font-bold uppercase rounded-lg tracking-wider mr-3 shadow-[0_0_10px_rgba(253,77,148,0.5)]">
                                New
                            </span>
                            <span className="text-white/70 text-xs font-medium mr-2">
                                System v3.0 is live
                            </span>
                        </div>

                        <div className="relative">
                            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-white/90 to-white/50 pb-2">
                                Design System
                            </h1>
                            <div className="absolute -top-10 -right-10 w-20 h-20 bg-neo-cyan/20 rounded-full blur-xl animate-pulse-slow" />
                        </div>

                        <p className="max-w-xl text-lg text-white/50 leading-relaxed font-light">
                            A comprehensive library of atomic components. <br />
                            <span className="text-neo-cyan">Fully customizable.</span> <span className="text-neo-pink">Production ready.</span>
                        </p>

                        <div className="flex gap-4 pt-4">
                            <button
                                onClick={() => onNavigate('template')}
                                className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-md text-white font-bold flex items-center gap-2 transition-all hover:scale-105"
                            >
                                <Monitor size={18} />
                                View Live Template
                            </button>
                        </div>
                    </div>

                    {/* --- COMPONENT MATRIX (Replaces old grid) --- */}
                    <div className="w-full relative z-10 px-8 pb-20">
                        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                        <ComponentMatrix config={config} />
                    </div>
                </div>
            </div>
        </div>
    );
};
