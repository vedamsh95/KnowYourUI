/**
 * InspectableItem — A smart wrapper that makes any component inspectable.
 * 
 * In Inspector mode: click to see exact code snippet, lesson, and API docs.
 * In Design mode: click to select for customization.
 * In Preview mode: no overlay, component works normally.
 */

import React, { useState, useCallback, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { TextureConfig } from '../types';
import { useDesign } from '../context/DesignContext';
import { generateSnippet, generateLesson, SnippetProps } from '../utils/snippetGenerator';
import { X, Copy, Check, Code, BookOpen, Play, Layers, Eye } from 'lucide-react';
import { PrismAsyncLight as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface InspectableItemProps {
    /** The Neo component name, e.g. 'NeoButton' */
    component: string;
    /** Props passed to the component (excluding config) */
    componentProps: SnippetProps;
    /** Children text if any */
    childrenText?: string;
    /** The actual rendered component */
    children: React.ReactNode;
    /** Additional label shown on hover */
    label?: string;
    /** Config from parent */
    config: TextureConfig;
}

// --- Copy Button Sub-Component ---
const CopyBtn: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
    const [copied, setCopied] = useState(false);
    const handleCopy = () => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };
    return (
        <button onClick={handleCopy} className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider transition-all ${copied ? 'text-green-400' : 'text-slate-400 hover:text-white'} ${className}`}>
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? 'Copied!' : 'Copy'}
        </button>
    );
};

// --- Inspector Panel (Full-Screen Modal) ---
const InspectorPanel: React.FC<{
    component: string;
    componentProps: SnippetProps;
    childrenText?: string;
    config: TextureConfig;
    onClose: () => void;
}> = ({ component, componentProps, childrenText, config, onClose }) => {
    const [tab, setTab] = useState<'snippet' | 'lesson' | 'source'>('snippet');

    const snippet = useMemo(() => generateSnippet(component, componentProps, childrenText), [component, componentProps, childrenText]);
    const lesson = useMemo(() => generateLesson(component, componentProps, childrenText), [component, componentProps, childrenText]);

    const cleanName = component.replace('Neo', '');

    const tabBtn = (id: typeof tab, icon: React.ElementType, label: string) => {
        const Icon = icon;
        return (
            <button
                onClick={() => setTab(id)}
                className={`flex items-center gap-2 px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all border-l-4 w-full text-left ${tab === id ? 'bg-white/10 border-blue-500 text-white' : 'border-transparent text-slate-500 hover:text-slate-300 hover:bg-white/5'
                    }`}
            >
                <Icon size={14} /> {label}
            </button>
        );
    };

    return createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 lg:p-8 bg-black/80 backdrop-blur-sm" onClick={onClose}>
            <div
                className="bg-[#0d1117] text-white w-full max-w-5xl h-[80vh] shadow-2xl flex rounded-xl overflow-hidden border border-white/10"
                onClick={e => e.stopPropagation()}
            >
                {/* Left Rail */}
                <div className="w-56 bg-[#0a0d12] border-r border-white/5 flex flex-col shrink-0">
                    <div className="p-5 border-b border-white/5">
                        <div className="flex items-center gap-2 mb-1">
                            <div className="w-7 h-7 bg-blue-600 flex items-center justify-center rounded-lg">
                                <Code size={14} className="text-white" />
                            </div>
                            <span className="font-black text-sm tracking-tight">INSPECTOR</span>
                        </div>
                        <div className="text-[10px] font-mono text-slate-600 uppercase tracking-widest mt-1">{cleanName}</div>
                    </div>

                    <div className="flex-1 py-3 space-y-0.5">
                        {tabBtn('snippet', Play, 'Quick Copy')}
                        {tabBtn('lesson', BookOpen, 'Learn')}
                        {tabBtn('source', Layers, 'Full Source')}
                    </div>

                    {/* Variant Info */}
                    <div className="p-4 border-t border-white/5 space-y-2">
                        <div className="text-[10px] font-mono text-slate-600 uppercase">Props Used</div>
                        <div className="flex flex-wrap gap-1">
                            {snippet.propsUsed.length > 0 ? snippet.propsUsed.map(p => (
                                <span key={p} className="text-[10px] px-1.5 py-0.5 bg-blue-500/10 text-blue-400 rounded font-mono">{p}</span>
                            )) : (
                                <span className="text-[10px] text-slate-600 italic">defaults only</span>
                            )}
                        </div>
                    </div>

                    {/* What this is */}
                    <div className="p-4 border-t border-white/5">
                        <div className="text-[10px] text-slate-500 leading-relaxed">
                            <span className="text-blue-400 font-bold">100% generic code.</span> No library needed — just React + Tailwind CSS. Copy and use anywhere.
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 flex flex-col min-w-0">
                    {/* Header */}
                    <div className="h-14 border-b border-white/5 flex items-center justify-between px-6 shrink-0 bg-[#0d1117]">
                        <h2 className="text-lg font-bold flex items-center gap-3">
                            {cleanName}
                            {snippet.propsUsed.includes('variant') && (
                                <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 font-mono">
                                    {componentProps.variant}
                                </span>
                            )}
                            <span className="text-xs text-slate-500 font-normal">{snippet.description}</span>
                        </h2>
                        <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-red-500/20 hover:text-red-400 transition-all">
                            <X size={16} />
                        </button>
                    </div>

                    {/* Scrollable Content */}
                    <div className="flex-1 overflow-y-auto p-6">

                        {/* TAB: Quick Copy */}
                        {tab === 'snippet' && (
                            <div className="space-y-6 animate-in slide-in-from-right-2 duration-200">
                                {/* Description */}
                                <div className="p-4 bg-blue-500/5 border border-blue-500/10 rounded-lg">
                                    <p className="text-sm text-slate-300">{snippet.description} — Copy the JSX below and drop it directly into your component.</p>
                                </div>

                                {/* Usage JSX */}
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="text-xs font-bold uppercase text-slate-500">JSX — Drop Into Your Component</h3>
                                        <CopyBtn text={snippet.usage} />
                                    </div>
                                    <div className="rounded-lg overflow-hidden border border-white/5">
                                        <SyntaxHighlighter language="tsx" style={vscDarkPlus} customStyle={{ margin: 0, padding: '1rem', background: '#0a0d12', fontSize: '13px' }}>
                                            {snippet.usage}
                                        </SyntaxHighlighter>
                                    </div>
                                </div>

                                {/* Tip */}
                                <div className="p-3 rounded-lg bg-green-500/5 border border-green-500/10 text-xs text-green-400">
                                    💡 <span className="font-bold">Pro tip:</span> This is pure Tailwind CSS. Change any class to match your design system — no config files needed.
                                </div>
                            </div>
                        )}

                        {/* TAB: Learn */}
                        {tab === 'lesson' && (
                            <div className="space-y-8 animate-in slide-in-from-right-2 duration-200">
                                <div className="p-4 bg-blue-500/5 border border-blue-500/10 rounded-lg">
                                    <h3 className="text-lg font-bold mb-1">{lesson.title}</h3>
                                    <p className="text-sm text-slate-400">Learn to build this component from scratch. No libraries — just React + Tailwind.</p>
                                </div>

                                {lesson.steps.map((step, i) => (
                                    <div key={i} className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <h4 className="text-sm font-bold text-white flex items-center gap-2">
                                                <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center font-bold">{i + 1}</span>
                                                {step.label}
                                            </h4>
                                            <CopyBtn text={step.code} />
                                        </div>
                                        <div className="rounded-lg overflow-hidden border border-white/5">
                                            <SyntaxHighlighter language="tsx" style={vscDarkPlus} showLineNumbers={i >= 2} customStyle={{ margin: 0, padding: '1rem', background: '#0a0d12', fontSize: '13px' }}>
                                                {step.code}
                                            </SyntaxHighlighter>
                                        </div>
                                        <p className="text-sm text-slate-400 leading-relaxed pl-8">{step.explanation}</p>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* TAB: Full Source */}
                        {tab === 'source' && (
                            <div className="space-y-4 animate-in slide-in-from-right-2 duration-200">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-sm font-bold">Complete Reusable Component</h3>
                                        <p className="text-xs text-slate-500 mt-0.5">Save as <code className="text-blue-400">{cleanName}.tsx</code> — zero dependencies, works anywhere</p>
                                    </div>
                                    <CopyBtn text={snippet.source} />
                                </div>
                                <div className="rounded-lg overflow-hidden border border-white/5">
                                    <SyntaxHighlighter language="tsx" style={vscDarkPlus} showLineNumbers customStyle={{ margin: 0, padding: '1rem', background: '#0a0d12', fontSize: '13px' }}>
                                        {snippet.source}
                                    </SyntaxHighlighter>
                                </div>

                                <div className="p-3 rounded-lg bg-green-500/5 border border-green-500/10 text-xs text-green-400">
                                    ✅ <span className="font-bold">Self-contained.</span> This file needs only React and Tailwind CSS. No special config, no theme providers, no build steps.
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

// --- Main Component ---
export const InspectableItem: React.FC<InspectableItemProps> = ({
    component,
    componentProps,
    childrenText,
    children,
    label,
    config
}) => {
    const { mode, selectedId, setSelectedId } = useDesign();
    const [isHovered, setIsHovered] = useState(false);
    const [isInspectorOpen, setIsInspectorOpen] = useState(false);
    const itemId = `${component}-${label || Object.values(componentProps).filter(v => typeof v === 'string').join('-')}`.toLowerCase().replace(/\s+/g, '-');

    const isInspector = mode === 'inspector';
    const isDesign = mode === 'design';
    const isActive = isInspector || isDesign;
    const isSelected = selectedId === itemId && isDesign;

    const handleClick = useCallback((e: React.MouseEvent) => {
        if (isInspector) {
            e.preventDefault();
            e.stopPropagation();
            setIsInspectorOpen(true);
        } else if (isDesign) {
            e.preventDefault();
            e.stopPropagation();
            setSelectedId(itemId);
        }
    }, [isInspector, isDesign, itemId, setSelectedId]);

    return (
        <>
            <div
                onClickCapture={isActive ? handleClick : undefined}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className={`relative transition-all duration-200 ${isActive ? 'cursor-pointer' : ''}`}
            >
                {/* Hover Overlay */}
                {isActive && (
                    <div className={`absolute -inset-1 z-40 pointer-events-none rounded-lg transition-all duration-200 ${isHovered
                        ? isInspector
                            ? 'border-2 border-dashed border-blue-500/50 bg-blue-500/5'
                            : 'border-2 border-dashed border-emerald-500/50 bg-emerald-500/5'
                        : isSelected
                            ? 'border-2 border-emerald-500/30'
                            : 'border border-transparent'
                        }`}>
                        {/* Hover Label */}
                        {isHovered && (
                            <div className={`absolute -top-6 left-1 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider z-50 whitespace-nowrap shadow-lg ${isInspector ? 'bg-blue-600 text-white' : 'bg-emerald-600 text-white'
                                }`}>
                                {isInspector ? (
                                    <span className="flex items-center gap-1"><Code size={10} /> {label || component}</span>
                                ) : (
                                    <span className="flex items-center gap-1"><Eye size={10} /> {label || component}</span>
                                )}
                            </div>
                        )}
                    </div>
                )}

                {/* Clone child to inject the itemId as `id` prop so overrides apply */}
                {React.isValidElement(children)
                    ? React.cloneElement(children as React.ReactElement<any>, { id: itemId })
                    : children}
            </div>

            {/* Inspector Modal */}
            {isInspectorOpen && (
                <InspectorPanel
                    component={component}
                    componentProps={componentProps}
                    childrenText={childrenText}
                    config={config}
                    onClose={() => setIsInspectorOpen(false)}
                />
            )}
        </>
    );
};
