
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { TextureConfig } from '../types';
import { getContrastRatio, getWCAGStatus } from '../utils';
import { generateConfigSnippet, generateComponentCode } from './preview/utils';
import { X, Copy, Check, Terminal, BookOpen, PenTool, CheckCircle2, AlertTriangle, FileCode, Monitor, Package, Play, Layers, Box, Cpu, Accessibility, FileJson } from 'lucide-react';
import { PrismAsyncLight as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { HandoffData } from '../data/handoff';

type Tab = 'quick-start' | 'theory' | 'api' | 'config';

// --- SUB-COMPONENTS ---

const CopyButton: React.FC<{ text: string }> = ({ text }) => {
    const [copied, setCopied] = useState(false);
    const handleCopy = () => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };
    return (
        <button onClick={handleCopy} className="text-xs font-bold uppercase flex items-center gap-1 hover:text-neo-pink transition-colors opacity-60 hover:opacity-100">
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            {copied ? 'Copied' : 'Copy'}
        </button>
    );
};

export const InspectorModal: React.FC<{
    config: TextureConfig;
    handoff: HandoffData;
    onClose: () => void;
}> = ({ config, handoff, onClose }) => {
    const [activeTab, setActiveTab] = useState<Tab>('quick-start');
    const isMui = config.techStack === 'mui';

    const renderMenuButton = (id: Tab, icon: React.ElementType, label: string) => {
        const Icon = icon;
        return (
            <button
                onClick={() => setActiveTab(id)}
                className={`
                w-full flex items-center gap-3 p-4 text-left font-bold text-xs uppercase tracking-wide transition-all border-l-4
                ${activeTab === id
                        ? 'bg-gray-100 border-neo-pink text-neo-dark'
                        : 'border-transparent text-gray-400 hover:text-white hover:bg-white/5'
                    }
            `}
            >
                <Icon className={`w-4 h-4 ${activeTab === id ? 'text-neo-pink' : ''}`} />
                {label}
            </button>
        )
    };

    // Use Portal to escape stacking contexts
    return createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 lg:p-12 bg-neo-dark/90 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-[#13141f] text-white w-full max-w-6xl h-[85vh] shadow-2xl flex rounded-xl overflow-hidden border border-white/10">

                {/* 1. LEFT RAIL (OPS CENTER) */}
                <div className="w-64 bg-[#0a0b10] border-r border-white/5 flex flex-col shrink-0">
                    <div className="p-6 border-b border-white/5">
                        <div className="flex items-center gap-3 mb-1">
                            <div className="w-8 h-8 bg-neo-pink flex items-center justify-center rounded">
                                <Terminal className="w-5 h-5 text-white" />
                            </div>
                            <span className="font-black tracking-tight text-lg">NEO-OPS</span>
                        </div>
                        <div className="text-[10px] font-mono opacity-40 uppercase tracking-widest pl-11">
                            System Inspector v2.0
                        </div>
                    </div>

                    <div className="flex-1 py-4 space-y-1">
                        {renderMenuButton('quick-start', Play, 'Quick Start')}
                        {renderMenuButton('theory', BookOpen, 'Theory & Design')}
                        {renderMenuButton('api', FileCode, 'Code & API')}
                        {renderMenuButton('config', FileJson, 'Configuration')}
                    </div>

                    <div className="p-6 border-t border-white/5">
                        <div className="flex items-center justify-between text-[10px] font-mono uppercase opacity-40 mb-2">
                            <span>Status</span>
                            <span className="text-green-400">Online</span>
                        </div>
                        <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full bg-neo-pink w-2/3 animate-pulse"></div>
                        </div>
                    </div>
                </div>

                {/* 2. MAIN STAGE */}
                <div className="flex-1 flex flex-col min-w-0 bg-[#13141f]">
                    {/* Header */}
                    <div className="h-20 border-b border-white/5 flex items-center justify-between px-8 shrink-0 bg-[#13141f]">
                        <div>
                            <h2 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
                                {handoff.title}
                                <span className={`text-[10px] px-2 py-0.5 rounded border ${isMui ? 'border-blue-500 text-blue-500' : 'border-teal-500 text-teal-500'}`}>
                                    {isMui ? 'MUI FRAMEWORK' : 'TAILWIND PRESET'}
                                </span>
                            </h2>
                        </div>
                        <button onClick={onClose} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-neo-pink hover:text-white transition-all">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Scrollable Content */}
                    <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">

                        {/* VIEW: QUICK START */}
                        {activeTab === 'quick-start' && (
                            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">

                                <div className="p-6 bg-gradient-to-br from-white/5 to-transparent rounded-lg border border-white/10">
                                    <h3 className="flex items-center gap-2 font-bold text-neo-pink uppercase text-sm mb-4">
                                        <Monitor className="w-4 h-4" /> Component Summary
                                    </h3>
                                    <p className="text-lg font-medium leading-relaxed opacity-90">
                                        {handoff.theory.summary}
                                    </p>
                                </div>

                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <h3 className="font-bold text-sm uppercase opacity-60">Wait, how do I use this?</h3>
                                        <CopyButton text={handoff.code.usage} />
                                    </div>
                                    <div className="rounded-lg overflow-hidden border border-white/10 shadow-lg">
                                        <SyntaxHighlighter language="jsx" style={vscDarkPlus} showLineNumbers={false} customStyle={{ margin: 0, padding: '1.5rem', background: '#0d0d0d' }}>
                                            {handoff.code.usage}
                                        </SyntaxHighlighter>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 bg-white/5 rounded border border-white/5">
                                        <strong className="block text-xs uppercase opacity-50 mb-1">Install</strong>
                                        <code className="text-sm font-mono text-neo-cyan">{handoff.code.install || 'No dependencies'}</code>
                                    </div>
                                    <div className="p-4 bg-white/5 rounded border border-white/5">
                                        <strong className="block text-xs uppercase opacity-50 mb-1">Export</strong>
                                        <code className="text-sm font-mono text-neo-pink">Named Export</code>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* VIEW: THEORY */}
                        {activeTab === 'theory' && (
                            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300 max-w-3xl">

                                {/* Philosophy */}
                                <section>
                                    <h3 className="text-xl font-black uppercase mb-4 flex items-center gap-3">
                                        <PenTool className="w-5 h-5 text-neo-pink" />
                                        Design Philosophy
                                    </h3>
                                    <div className="prose prose-invert prose-lg">
                                        <p>{handoff.theory.philosophy}</p>
                                    </div>
                                </section>

                                <hr className="border-white/10" />

                                {/* Physics */}
                                <section>
                                    <h3 className="text-xl font-black uppercase mb-4 flex items-center gap-3">
                                        <Layers className="w-5 h-5 text-neo-cyan" />
                                        Physics & Interaction
                                    </h3>
                                    <div className="bg-[#0f1016] p-6 rounded-lg border-l-4 border-neo-cyan">
                                        <p className="font-mono text-sm leading-relaxed opacity-80">
                                            {handoff.theory.physics}
                                        </p>
                                    </div>
                                </section>

                                {/* A11y */}
                                <section>
                                    <h3 className="text-xl font-black uppercase mb-4 flex items-center gap-3">
                                        <Accessibility className="w-5 h-5 text-green-400" />
                                        Accessibility Guidelines
                                    </h3>
                                    <ul className="list-disc list-inside space-y-2 opacity-80">
                                        <li>{handoff.theory.a11y}</li>
                                        <li>Ensure visible focus states are preserved (ring-offset-2).</li>
                                        <li>Verify color contrast using the built-in checker below.</li>
                                    </ul>
                                </section>

                            </div>
                        )}

                        {/* VIEW: API & CODE */}
                        {activeTab === 'api' && (
                            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">

                                {/* Source Code */}
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <h3 className="font-bold text-sm uppercase flex items-center gap-2">
                                            <FileCode className="w-4 h-4 text-neo-pink" /> Source Code
                                        </h3>
                                        <CopyButton text={generateComponentCode(handoff.id, config) || (isMui && handoff.code.muiComponent ? handoff.code.muiComponent : handoff.code.component)} />
                                    </div>
                                    <div className="rounded-lg overflow-hidden border border-white/10 shadow-2xl">
                                        <SyntaxHighlighter language="tsx" style={vscDarkPlus} showLineNumbers customStyle={{ margin: 0, padding: '1.5rem', maxHeight: '500px' }}>
                                            {generateComponentCode(handoff.id, config) || (isMui && handoff.code.muiComponent ? handoff.code.muiComponent : handoff.code.component)}
                                        </SyntaxHighlighter>
                                    </div>
                                </div>

                                {/* Props Table */}
                                <div>
                                    <h3 className="font-bold text-sm uppercase mb-4 flex items-center gap-2">
                                        <Cpu className="w-4 h-4 text-neo-cyan" /> Component API
                                    </h3>
                                    <div className="bg-white/5 rounded-lg overflow-hidden border border-white/10">
                                        <table className="w-full text-left text-sm">
                                            <thead className="bg-white/5 text-xs font-bold uppercase text-white/50">
                                                <tr>
                                                    <th className="p-4">Prop Name</th>
                                                    <th className="p-4">Type</th>
                                                    <th className="p-4">Default</th>
                                                    <th className="p-4">Description</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-white/5 font-mono">
                                                {handoff.code.props?.map((prop, idx) => (
                                                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                                                        <td className="p-4 text-neo-pink">{prop.name}</td>
                                                        <td className="p-4 text-neo-cyan">{prop.type}</td>
                                                        <td className="p-4 opacity-50">{prop.default}</td>
                                                        <td className="p-4 opacity-80 font-sans">{prop.description}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                            </div>
                        )}

                        {/* VIEW: CONFIG */}
                        {activeTab === 'config' && (
                            <div className="animate-in slide-in-from-right-4 duration-300">
                                <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 rounded mb-6 text-sm flex gap-3 items-center">
                                    <AlertTriangle className="w-5 h-5 shrink-0" />
                                    <p>Global configuration affects all components. Copy this to your {isMui ? 'theme.ts' : 'tailwind.config.js'}.</p>
                                </div>

                                <div className="rounded-lg overflow-hidden border border-white/10">
                                    <SyntaxHighlighter language="javascript" style={vscDarkPlus} showLineNumbers customStyle={{ margin: 0, padding: '1.5rem' }}>
                                        {generateConfigSnippet(config)}
                                    </SyntaxHighlighter>
                                </div>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
};
