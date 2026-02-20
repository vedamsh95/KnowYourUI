import React from 'react';
import { TextureConfig, Tier } from '../../types';
import { NeoButton } from '../preview/NeoButton';
import { RotateCcw, Save, Trash2, MousePointer2 } from 'lucide-react';

interface ComponentMatrixProps {
    config: TextureConfig;
}

export const ComponentMatrix: React.FC<ComponentMatrixProps> = ({ config }) => {
    return (
        <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-[120px_1fr] gap-8 animate-in fade-in duration-500">
            {/* Row Labels */}
            <div className="hidden md:flex flex-col gap-16 pt-14 text-right">
                {['Primary', 'Secondary', 'Ghost', 'Destructive'].map(label => (
                    <div key={label} className="h-10 flex items-center justify-end">
                        <span className="text-sm font-medium text-slate-400">{label}</span>
                    </div>
                ))}
            </div>

            {/* The Matrix */}
            <div className="flex flex-col gap-16">

                {/* Header Row */}
                <div className="grid grid-cols-4 gap-4 pb-2 border-b border-white/10">
                    {['Default', 'Hover', 'Loading', 'Disabled'].map(header => (
                        <div key={header} className="text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">
                            {header}
                        </div>
                    ))}
                </div>

                {/* Primary Row */}
                <div className="grid grid-cols-4 gap-4 items-center justify-items-center">
                    <NeoButton config={config} variant="primary">Button</NeoButton>
                    <div className="relative group">
                        {/* We can't easily force hover state in CSS-in-JS without a prop, so we simulate visuals or just show the button */}
                        <NeoButton config={config} variant="primary" className="brightness-110 shadow-lg transform -translate-y-0.5">Button</NeoButton>
                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Simulated Hover</div>
                    </div>
                    <NeoButton config={config} variant="primary">
                        <RotateCcw className="animate-spin mr-2 h-4 w-4" /> Saving
                    </NeoButton>
                    <NeoButton config={config} variant="primary" disabled>Button</NeoButton>
                </div>

                {/* Secondary Row */}
                <div className="grid grid-cols-4 gap-4 items-center justify-items-center">
                    <NeoButton config={config} variant="secondary">Button</NeoButton>
                    <NeoButton config={config} variant="secondary" className="bg-white/10 border-white/30 text-white">Button</NeoButton>
                    <NeoButton config={config} variant="secondary">
                        <RotateCcw className="animate-spin mr-2 h-4 w-4" /> Saving
                    </NeoButton>
                    <NeoButton config={config} variant="secondary" disabled>Button</NeoButton>
                </div>

                {/* Ghost Row */}
                <div className="grid grid-cols-4 gap-4 items-center justify-items-center">
                    <NeoButton config={config} variant="ghost">Button</NeoButton>
                    <NeoButton config={config} variant="ghost" className="bg-primary/10 text-primary">Button</NeoButton>
                    <div className="opacity-50"><NeoButton config={config} variant="ghost"><RotateCcw className="animate-spin h-4 w-4" /></NeoButton></div>
                    <NeoButton config={config} variant="ghost" disabled>Button</NeoButton>
                </div>

                {/* Destructive Row */}
                <div className="grid grid-cols-4 gap-4 items-center justify-items-center">
                    {/* Accessing colors directly via style for destructive override as NeoButton might not have a 'destructive' variant yet */}
                    <button className="px-6 py-2 rounded font-bold text-white bg-red-600 hover:bg-red-500 transition-all shadow-lg shadow-red-900/20" style={{ borderRadius: config.borderRadius }}>
                        Delete
                    </button>
                    <button className="px-6 py-2 rounded font-bold text-white bg-red-500 ring-2 ring-red-500/30" style={{ borderRadius: config.borderRadius }}>
                        Delete
                    </button>
                    <button className="px-6 py-2 rounded font-bold text-white bg-red-600 opacity-80 flex items-center gap-2" style={{ borderRadius: config.borderRadius }}>
                        <Trash2 size={16} className="animate-bounce" /> Deleting
                    </button>
                    <button className="px-6 py-2 rounded font-bold text-slate-500 bg-slate-800 cursor-not-allowed" style={{ borderRadius: config.borderRadius }}>
                        Delete
                    </button>
                </div>

            </div>
        </div>
    );
};
