import React from 'react';
import { Settings2, RotateCcw } from 'lucide-react';

export interface PhysicsParam {
    label: string;
    value: number;
    min: number;
    max: number;
    step?: number;
    onChange: (val: number) => void;
}

export interface PhysicsTweakerProps {
    title?: string;
    params: PhysicsParam[];
    onReset?: () => void;
}

export const PhysicsTweaker: React.FC<PhysicsTweakerProps> = ({ title = "Physics Lab", params, onReset }) => {
    return (
        <div className="w-full max-w-sm bg-slate-900/80 backdrop-blur-md rounded-xl border border-white/10 overflow-hidden shadow-2xl">
            <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
                <div className="flex items-center gap-2 text-neo-cyan">
                    <Settings2 className="w-4 h-4" />
                    <span className="font-black uppercase text-xs tracking-widest">{title}</span>
                </div>
                {onReset && (
                    <button
                        onClick={onReset}
                        className="p-1 hover:bg-white/10 rounded transition-colors text-white/50 hover:text-white"
                        title="Reset Physics"
                    >
                        <RotateCcw className="w-3 h-3" />
                    </button>
                )}
            </div>

            <div className="p-6 space-y-6">
                {params.map((param, idx) => (
                    <div key={idx} className="space-y-2">
                        <div className="flex justify-between items-center">
                            <label className="text-xs font-bold uppercase text-slate-400 tracking-wider">
                                {param.label}
                            </label>
                            <span className="text-xs font-mono text-neo-pink bg-neo-pink/10 px-2 py-0.5 rounded border border-neo-pink/20">
                                {param.value}
                            </span>
                        </div>
                        <div className="relative h-6 flex items-center">
                            <input
                                type="range"
                                min={param.min}
                                max={param.max}
                                step={param.step || 1}
                                value={param.value}
                                onChange={(e) => param.onChange(Number(e.target.value))}
                                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-neo-cyan hover:accent-neo-pink transition-all"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
