import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { Settings, Bell, Rocket, Search, Eye, Code, Paintbrush, ZoomIn, ZoomOut, Check, ChevronDown, Monitor, Smartphone, Tablet, PanelLeftClose, PanelRightClose, PanelLeft, PanelRight, ArrowLeft } from 'lucide-react';
import { useDesign } from '../../context/DesignContext';

interface DesignLabLayoutProps {
    config: TextureConfig;
    currentView?: string;
    onBack?: () => void;
    sidebar: React.ReactNode;
    propertiesPanel: React.ReactNode;
    children: React.ReactNode;
    headerAction?: React.ReactNode;
}

export const DesignLabLayout: React.FC<DesignLabLayoutProps> = ({ config, currentView, onBack, sidebar, propertiesPanel, children, headerAction }) => {
    const [leftSidebarOpen, setLeftSidebarOpen] = useState(true);
    const [rightSidebarOpen, setRightSidebarOpen] = useState(true);
    const { mode, setMode } = useDesign();

    return (
        <>
            {/* Google Fonts: Bungee */}
            <link href="https://fonts.googleapis.com/css2?family=Bungee&display=swap" rel="stylesheet" />
            <div className="flex flex-col h-screen w-full bg-[#111a22] text-white font-sans overflow-hidden">

                {/* Top Header */}
                <header className="flex-none flex items-center justify-between px-6 py-3 border-b border-[#233648] bg-[#111a22]">
                    <div className="flex items-center gap-4">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
                            <span className="font-black text-white text-lg" style={{ fontFamily: 'Bungee, cursive' }}>K</span>
                        </div>
                        <h2 className="text-lg font-bold tracking-tight" style={{ fontFamily: 'Bungee, cursive' }}>
                            KnowYour<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">UI</span>
                        </h2>
                    </div>

                    {/* Center - Global Actions / Breadcrumbs could go here */}

                    <div className="flex gap-3 items-center">
                        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#1a2632] border border-[#233648]">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            <span className="text-xs font-medium text-slate-400">v3.0 Live</span>
                        </div>

                        <button className="flex items-center gap-2 px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold rounded-lg transition-colors">
                            <Rocket size={16} />
                            <span>Publish</span>
                        </button>

                        <button className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#1a2632] border border-[#233648] hover:bg-[#233648] transition-colors text-slate-400 hover:text-white">
                            <Bell size={18} />
                        </button>

                        <button className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#1a2632] border border-[#233648] hover:bg-[#233648] transition-colors">
                            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500" />
                        </button>
                    </div>
                </header>

                {/* Main Layout */}
                <div className="flex flex-1 overflow-hidden">

                    {/* Left Sidebar: Navigation */}
                    {leftSidebarOpen && (
                        <aside className="w-64 flex-none flex flex-col border-r border-[#233648] bg-[#111a22] relative">
                            <div className="p-4 border-b border-[#233648]/50">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                                    <input
                                        type="text"
                                        placeholder="Search..."
                                        className="w-full bg-[#1a2632] border border-[#233648] text-sm rounded-lg pl-9 pr-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                                    />
                                </div>
                            </div>
                            <div className="flex-1 overflow-y-auto p-2">
                                {sidebar}
                            </div>
                        </aside>
                    )}

                    {/* Center Stage: Canvas */}
                    <main className="flex-1 flex flex-col min-w-0 bg-[#0c1218] relative">
                        {/* Canvas Toolbar */}
                        <div className="h-14 border-b border-[#233648] flex items-center justify-between px-6 bg-[#111a22]">
                            <div className="flex items-center gap-2">
                                {/* Left sidebar toggle */}
                                <button
                                    onClick={() => setLeftSidebarOpen(!leftSidebarOpen)}
                                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#233648] transition-colors"
                                    title={leftSidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
                                >
                                    {leftSidebarOpen ? <PanelLeftClose size={16} /> : <PanelLeft size={16} />}
                                </button>

                                {/* Back Button — only shown when drilled into a page */}
                                {currentView && currentView !== 'home' && onBack && (
                                    <>
                                        <div className="w-px h-4 bg-[#233648]"></div>
                                        <button
                                            onClick={onBack}
                                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#233648] transition-all text-xs font-medium"
                                            title="Back to home"
                                        >
                                            <ArrowLeft size={14} />
                                            <span className="hidden sm:inline">Back</span>
                                        </button>
                                        <div className="w-px h-4 bg-[#233648]"></div>
                                    </>
                                )}

                                <span className="text-slate-500 text-sm">Components</span>
                                <span className="text-slate-600 text-sm">/</span>
                                <h1 className="text-white font-semibold text-sm">
                                    {mode === 'preview' ? 'Preview' : mode === 'inspector' ? 'Inspector' : 'Design'}
                                </h1>
                                {mode !== 'preview' && (
                                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase ${mode === 'inspector' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'}`}>
                                        {mode === 'inspector' ? 'Click components to inspect' : 'Click components to design'}
                                    </span>
                                )}
                            </div>

                            <div className="flex items-center gap-2">
                                {/* Mode Toggles */}
                                <div className="flex bg-[#1a2632] rounded-lg p-0.5 border border-[#233648]">
                                    <button
                                        onClick={() => setMode('preview')}
                                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-all ${mode === 'preview' ? 'text-white bg-[#233648] shadow-sm' : 'text-slate-500 hover:text-slate-300'
                                            }`}
                                        title="Preview Mode"
                                    >
                                        <Eye size={14} />
                                        <span className="hidden sm:inline">Preview</span>
                                    </button>
                                    <button
                                        onClick={() => setMode('inspector')}
                                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-all ${mode === 'inspector' ? 'text-blue-400 bg-blue-500/10 shadow-sm border border-blue-500/20' : 'text-slate-500 hover:text-slate-300'
                                            }`}
                                        title="Inspector Mode — Click any component to see its code"
                                    >
                                        <Code size={14} />
                                        <span className="hidden sm:inline">Inspect</span>
                                    </button>
                                    <button
                                        onClick={() => setMode('design')}
                                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-all ${mode === 'design' ? 'text-emerald-400 bg-emerald-500/10 shadow-sm border border-emerald-500/20' : 'text-slate-500 hover:text-slate-300'
                                            }`}
                                        title="Design Mode — Click any component to customize it"
                                    >
                                        <Paintbrush size={14} />
                                        <span className="hidden sm:inline">Design</span>
                                    </button>
                                </div>
                                <div className="w-px h-4 bg-[#233648] mx-1"></div>
                                {/* Right sidebar toggle */}
                                <button
                                    onClick={() => setRightSidebarOpen(!rightSidebarOpen)}
                                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#233648] transition-colors"
                                    title={rightSidebarOpen ? 'Hide properties' : 'Show properties'}
                                >
                                    {rightSidebarOpen ? <PanelRightClose size={16} /> : <PanelRight size={16} />}
                                </button>
                            </div>
                        </div>

                        {/* Canvas Area with Dot Pattern */}
                        <div className="flex-1 overflow-auto p-8 relative flex flex-col items-center">
                            {/* Dot Pattern Background */}
                            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none"
                                style={{ backgroundImage: 'radial-gradient(#233648 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
                            </div>

                            <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#111a22] to-transparent pointer-events-none z-10" />

                            <div className="relative z-10 w-full max-w-5xl">
                                {children}
                            </div>
                        </div>

                        {/* Zoom Controls */}
                        <div className="absolute bottom-6 left-6 flex items-center gap-2 bg-[#111a22] border border-[#233648] rounded-full px-3 py-1.5 shadow-xl z-20">
                            <button className="text-slate-400 hover:text-white"><ZoomOut size={14} /></button>
                            <span className="text-xs font-mono text-slate-300 w-10 text-center">100%</span>
                            <button className="text-slate-400 hover:text-white"><ZoomIn size={14} /></button>
                        </div>
                    </main>

                    {/* Right Column: Properties */}
                    {rightSidebarOpen && (
                        <aside className="w-80 flex-none flex flex-col border-l border-[#233648] bg-[#111a22]">
                            <div className="px-5 py-4 border-b border-[#233648] sticky top-0 z-10 bg-[#111a22]">
                                <h3 className="text-white font-semibold text-sm">Properties</h3>
                            </div>
                            <div className="flex-1 overflow-y-auto">
                                {propertiesPanel}
                            </div>
                        </aside>
                    )}

                </div>
            </div>
        </>
    );
};
