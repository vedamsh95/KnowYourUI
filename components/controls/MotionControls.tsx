import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { Activity, ChevronDown, ChevronUp } from 'lucide-react';

interface MotionControlsProps {
    config: TextureConfig;
    setConfig: React.Dispatch<React.SetStateAction<TextureConfig>>;
}

export const MotionControls: React.FC<MotionControlsProps> = ({ config, setConfig }) => {
    const [isOpen, setIsOpen] = useState(false);

    const updateConfig = (key: keyof TextureConfig, value: any) => {
        setConfig(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="border-b border-white/10 last:border-b-0">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
            >
                <div className="flex items-center gap-3 font-bold uppercase text-xs tracking-widest text-white">
                    <Activity className="w-4 h-4" />
                    <span className="font-bold uppercase tracking-wide">Motion</span>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {isOpen && (
                <div className="p-4 bg-transparent animate-in slide-in-from-top-2 duration-200">
                    <div className="mb-4">
                        <div className="flex justify-between items-center mb-2">
                            <label className="block text-xs font-bold uppercase tracking-wider opacity-70 text-slate-400">Marquee Speed (s)</label>
                            <div className="text-right text-xs font-mono text-white">{config.marqueeSpeed}s</div>
                        </div>
                        <input
                            type="range" min="5" max="60"
                            value={config.marqueeSpeed}
                            onChange={(e) => updateConfig('marqueeSpeed', Number(e.target.value))}
                            className="w-full accent-neo-pink"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-xs font-bold uppercase tracking-wider opacity-70 mb-2 text-slate-400">Marquee Direction</label>
                        <select
                            value={config.marqueeDirection}
                            onChange={(e) => updateConfig('marqueeDirection', e.target.value)}
                            className="w-full p-2 border border-white/10 font-bold bg-black/40 text-white focus:border-neo-pink outline-none rounded"
                        >
                            <option value="normal">Left</option>
                            <option value="reverse">Right</option>
                        </select>
                    </div>

                    <div className="mb-4">
                        <label className="block text-xs font-bold uppercase tracking-wider opacity-70 mb-2 text-slate-400">Marquee Style</label>
                        <select
                            value={config.marqueeStyle}
                            onChange={(e) => updateConfig('marqueeStyle', e.target.value)}
                            className="w-full p-2 border border-white/10 font-bold bg-black/40 text-white focus:border-neo-pink outline-none rounded"
                        >
                            <option value="classic">Classic</option>
                            <option value="wavy">Path-Follower (Wavy)</option>
                            <option value="parallax">Multi-Layer Depth</option>
                            <option value="vertical">Vertical Ticker</option>
                        </select>
                    </div>

                    <div className="border-t border-white/10 border-dashed my-4 pt-4">
                        <div className="mb-4">
                            <label className="block text-xs font-bold uppercase tracking-wider opacity-70 mb-2 text-slate-400">Title Animation</label>
                            <select
                                value={config.animationType}
                                onChange={(e) => updateConfig('animationType', e.target.value)}
                                className="w-full p-2 border border-white/10 font-bold bg-black/40 text-white focus:border-neo-pink outline-none rounded"
                            >
                                <option value="none">None</option>
                                <option value="jitter">Jitter</option>
                                <option value="bounce">Bounce</option>
                                <option value="pulse">Pulse</option>
                                <option value="glitch">Glitch</option>
                            </select>
                        </div>

                        <div className="mb-4">
                            <div className="flex justify-between items-center mb-2">
                                <label className="block text-xs font-bold uppercase tracking-wider opacity-70 text-slate-400">Animation Speed (Multiplier)</label>
                                <div className="text-right text-xs font-mono text-white">x{config.animationSpeed}</div>
                            </div>
                            <input
                                type="range" min="0.1" max="5" step="0.1"
                                value={config.animationSpeed}
                                onChange={(e) => updateConfig('animationSpeed', Number(e.target.value))}
                                className="w-full accent-neo-pink"
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
