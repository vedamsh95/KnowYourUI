import React from 'react';
import { TextureConfig } from '../types';
import { Settings2, Download, Menu, X } from 'lucide-react';

interface HeaderProps {
    config: TextureConfig;
    onToggleControls: () => void;
    onOpenExport: () => void;
    isControlsOpen: boolean;
}

export const Header: React.FC<HeaderProps> = ({ config, onToggleControls, onOpenExport, isControlsOpen }) => {
    return (
        <header
            className="fixed top-0 left-0 right-0 z-[60] h-16 px-6 flex items-center justify-between border-b border-white/10 backdrop-blur-md transition-colors duration-300"
            style={{
                backgroundColor: 'rgba(0,0,0,0.4)',
                color: '#ffffff'
            }}
        >
            {/* Logo Area */}
            <div className="flex items-center gap-2 select-none">
                <div className="w-8 h-8 bg-gradient-to-br from-neo-pink to-neo-cyan rounded-lg flex items-center justify-center shadow-lg shadow-neo-pink/20">
                    <span className="font-black text-white text-lg">K</span>
                </div>
                <div className="flex flex-col leading-none">
                    <span className="font-bold tracking-tight text-white">KnowYourUI</span>
                    <span className="text-[10px] uppercase text-white/50 tracking-widest font-mono">Design Lab</span>
                </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
                <button
                    onClick={onOpenExport}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold uppercase tracking-wider transition-all hover:scale-105 active:scale-95"
                >
                    <Download size={14} />
                    <span className="hidden sm:inline">Export</span>
                </button>

                <button
                    onClick={onToggleControls}
                    className={`
                        flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-bold uppercase tracking-wider transition-all hover:scale-105 active:scale-95
                        ${isControlsOpen
                            ? 'bg-neo-cyan text-neo-dark border-neo-cyan shadow-[0_0_15px_rgba(0,255,255,0.4)]'
                            : 'bg-white text-neo-dark border-white hover:bg-gray-100'}
                    `}
                >
                    {isControlsOpen ? <X size={16} /> : <Settings2 size={16} />}
                    <span>Tune</span>
                </button>
            </div>
        </header>
    );
};
