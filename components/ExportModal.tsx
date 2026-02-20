import React, { useState } from 'react';
import { TextureConfig } from '../types';
import { X, Copy, Check, FileJson, Code2 } from 'lucide-react';

interface ExportModalProps {
    config: TextureConfig;
    onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ config, onClose }) => {
    const [activeTab, setActiveTab] = useState<'tokens' | 'tailwind'>('tokens');
    const [copied, setCopied] = useState(false);

    // DTCG (Design Tokens Community Group) Format
    const generateTokens = () => {
        return JSON.stringify({
            "color": {
                "brand": {
                    "primary": { "value": config.colors.primary, "type": "color" },
                    "secondary": { "value": config.colors.secondary, "type": "color" },
                    "surface": { "value": config.colors.surface, "type": "color" },
                    "background": { "value": config.colors.background, "type": "color" },
                    "text": { "value": config.colors.text, "type": "color" },
                    "shadow": { "value": config.colors.shadow, "type": "color" }
                }
            },
            "size": {
                "radius": {
                    "card": { "value": `${config.borderRadius}px`, "type": "dimension" },
                    "button": { "value": `${config.buttonBorderRadius}px`, "type": "dimension" }
                },
                "border": {
                    "base": { "value": `${config.borderWidth}px`, "type": "dimension" }
                }
            },
            "effect": {
                "shadow": {
                    "base": { "value": `${config.shadowOffset}px ${config.shadowOffset}px 0px ${config.colors.shadow}`, "type": "shadow" }
                },
                "glass": {
                    "blur": { "value": `${config.glassBlur}px`, "type": "blur" },
                    "opacity": { "value": `${config.surfaceOpacity}%`, "type": "opacity" }
                }
            }
        }, null, 2);
    };

    // Tailwind Config (v3/v4 compatible structure)
    const generateTailwind = () => {
        return `module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '${config.colors.primary}',
          secondary: '${config.colors.secondary}',
          surface: '${config.colors.surface}',
          background: '${config.colors.background}',
          text: '${config.colors.text}',
          shadow: '${config.colors.shadow}',
        }
      },
      borderRadius: {
        'card': '${config.borderRadius}px',
        'button': '${config.buttonBorderRadius}px',
      },
      borderWidth: {
        'base': '${config.borderWidth}px',
      },
      boxShadow: {
        'neo': '${config.shadowOffset}px ${config.shadowOffset}px 0px ${config.colors.shadow}',
      },
      fontFamily: {
        'brand': ['"${config.fontFamily}"', 'sans-serif'],
      }
    }
  }
}`;
    };

    const code = activeTab === 'tokens' ? generateTokens() : generateTailwind();

    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-neo-dark/90 backdrop-blur-sm animate-in fade-in">
            <div className="bg-white w-full max-w-3xl border-4 border-neo-dark shadow-[12px_12px_0px_#44FFFF] flex flex-col max-h-[90vh]">
                
                {/* Header */}
                <div className="bg-neo-dark text-white p-6 flex justify-between items-center border-b-4 border-neo-dark">
                    <div>
                        <h2 className="text-2xl font-black uppercase tracking-tighter">Developer Export</h2>
                        <p className="text-xs font-mono text-neo-cyan">Ready for Production</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex border-b-4 border-neo-dark">
                    <button 
                        onClick={() => setActiveTab('tokens')}
                        className={`flex-1 p-4 font-black uppercase flex items-center justify-center gap-2 transition-colors ${activeTab === 'tokens' ? 'bg-neo-pink text-white' : 'hover:bg-gray-100'}`}
                    >
                        <FileJson className="w-5 h-5" /> Design Tokens (JSON)
                    </button>
                    <button 
                        onClick={() => setActiveTab('tailwind')}
                        className={`flex-1 p-4 font-black uppercase flex items-center justify-center gap-2 transition-colors ${activeTab === 'tailwind' ? 'bg-neo-pink text-white' : 'hover:bg-gray-100'}`}
                    >
                        <Code2 className="w-5 h-5" /> Tailwind Config
                    </button>
                </div>

                {/* Code Area */}
                <div className="flex-1 bg-[#1e1e1e] p-6 overflow-auto relative group">
                    <pre className="text-sm font-mono text-gray-300 leading-relaxed">
                        {code}
                    </pre>
                    <button 
                        onClick={handleCopy}
                        className="absolute top-6 right-6 flex items-center gap-2 bg-white text-neo-dark px-4 py-2 font-bold uppercase text-xs border-2 border-transparent hover:border-neo-pink hover:text-neo-pink transition-all"
                    >
                        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        {copied ? 'Copied' : 'Copy Code'}
                    </button>
                </div>

                {/* Footer */}
                <div className="p-4 bg-gray-50 border-t-4 border-neo-dark text-center">
                    <p className="text-xs font-bold opacity-60 uppercase">
                        {activeTab === 'tokens' ? 'Standard DTCG Format compatible with Style Dictionary' : 'Compatible with Tailwind CSS v3 & v4'}
                    </p>
                </div>

            </div>
        </div>
    );
};