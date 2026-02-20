import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { X, AlertTriangle, Layers, Ruler, MousePointer2, Info, Type, Layout, Fingerprint, Eye, ArrowRightLeft, AlignCenter } from 'lucide-react';
import { getContrastRatio, getWCAGStatus, rgbToHex } from '../utils';

interface AnatomyOverlayProps {
  isActive: boolean;
  onClose: () => void;
}

type InspectionMode = 'layout' | 'text' | 'interact';

interface AnalyzedElement {
  id: string;
  rect: DOMRect;
  tagName: string;
  computed: CSSStyleDeclaration;
  
  // Layout Data
  display?: string;
  flexGap?: string;
  justify?: string;
  align?: string;
  
  // Text Data
  fontSize?: string;
  lineHeight?: number; // Unitless
  charCount?: number;
  contrast?: { ratio: number; status: 'AAA' | 'AA' | 'Fail' };
  
  // Interaction Data
  tabIndex?: number;
  isTouchTargetUnsafe?: boolean; // < 44px
}

const ProLessonModal: React.FC<{ onClose: () => void; type: string }> = ({ onClose, type }) => {
    const lessons: Record<string, { title: string, content: string, proTip: string }> = {
        'flex': {
            title: 'Flexbox Logic',
            content: 'We use CSS Flexbox to control layout. The dashed purple lines show the flex container boundaries. The labels show how space is distributed (Justify) and how items align (Align).',
            proTip: 'Use "gap" instead of margins on children to maintain consistent spacing.'
        },
        'typography': {
            title: 'Vertical Rhythm',
            content: 'Readability is governed by Line Height (Leading) and Line Length (Measure). Lines longer than 75 characters cause eye fatigue. Line height under 1.4x font size feels cramped.',
            proTip: 'Aim for a unitless line-height of 1.5 for body text and 1.1-1.2 for headings.'
        },
        'contrast': {
            title: 'WCAG Contrast',
            content: 'Text must have sufficient contrast against its background to be readable. AA standard is 4.5:1. Large text needs 3:1.',
            proTip: 'Don\'t trust your eyes. Use this calculator. Monitors vary, math does not.'
        },
        'touch': {
            title: 'Touch Targets',
            content: 'Interactive elements must be at least 44x44px to be easily tappable on mobile devices. Fitts\'s Law dictates that smaller targets take longer to hit.',
            proTip: 'If a button looks small, increase its padding or invisible hit area.'
        },
        'negative-space': {
            title: 'Negative Space',
            content: 'The internal padding ($space-24) is 150% of our base unit. This extra "breathing room" reduces cognitive load, allowing the user to focus on the Metric without distraction.',
            proTip: 'Good spacing is invisible; bad spacing is obvious. Always use multiples of 4px.'
        },
        'edge-treatment': {
            title: 'Edge Treatment',
            content: 'Notice the 1px "Inner Glow" on our Glassmorphism card. This is not just a border; it simulates a light source to define the edge against complex backgrounds.',
            proTip: 'Borders on glass elements ensure contrast against varying backgrounds.'
        },
        'shadow-physics': {
            title: 'Shadow Physics',
            content: 'Our Neo-Brutalist shadows have 0% blur. This creates a high-contrast "Sticker" effect, which signifies that this card is a separate, interactive layer in the physical space of the UI.',
            proTip: 'Hard shadows imply manufactured precision, while soft shadows imply organic depth.'
        }
    };

    const lesson = lessons[type] || { title: 'Anatomy Mode', content: 'Inspect the structural integrity of your design.', proTip: 'Toggle filters to see different layers.' };

    return (
        <div 
            className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in pointer-events-auto"
            onClick={onClose}
        >
            <div 
                className="bg-white max-w-lg w-full border-4 border-black shadow-[10px_10px_0px_#FD4D94] p-6 relative"
                onClick={(e) => e.stopPropagation()}
            >
                <button onClick={onClose} className="absolute top-4 right-4 hover:bg-black hover:text-white p-1 transition-colors">
                    <X className="w-6 h-6" />
                </button>
                <div className="flex items-center gap-2 mb-4">
                    <div className="bg-black text-white p-2">
                        <Info className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl font-black uppercase">{lesson.title}</h2>
                </div>
                <p className="text-lg font-medium leading-relaxed mb-6 opacity-80">
                    {lesson.content}
                </p>
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
                    <strong className="block text-xs font-black uppercase text-blue-800 mb-1">Pro Tip</strong>
                    <p className="text-sm text-blue-900">{lesson.proTip}</p>
                </div>
            </div>
        </div>
    );
};

export const AnatomyOverlay: React.FC<AnatomyOverlayProps> = ({ isActive, onClose }) => {
  const [elements, setElements] = useState<AnalyzedElement[]>([]);
  const [activeFilter, setActiveFilter] = useState<InspectionMode>('layout');
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null);

  // --- HELPER: RECURSIVE BACKGROUND CHECK ---
  // Traverses up the DOM to find the actual visible background color
  const getVisibleBackgroundColor = (el: Element): string => {
      let current: Element | null = el;
      while (current) {
          const style = window.getComputedStyle(current);
          const bg = style.backgroundColor;
          // Check if not transparent (rgba(0, 0, 0, 0))
          if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
              return bg;
          }
          current = current.parentElement;
      }
      return 'rgb(255, 255, 255)'; // Default to white
  };

  // --- SCANNER ENGINE ---
  const scanDOM = useCallback(() => {
    if (!isActive) return;

    const results: AnalyzedElement[] = [];
    let selector = '';

    // 1. Determine targets based on filter
    if (activeFilter === 'layout') {
        selector = 'div, section, main, header, footer, nav, ul';
    } else if (activeFilter === 'text') {
        selector = 'h1, h2, h3, h4, h5, h6, p, span, li, label, a, button';
    } else if (activeFilter === 'interact') {
        selector = 'button, input, textarea, select, a, [tabindex]';
    }

    const targets = document.querySelectorAll(selector);
    let focusOrderIndex = 1;

    targets.forEach((el, idx) => {
        if (el.closest('#anatomy-overlay')) return; // Skip overlay itself
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        
        const style = window.getComputedStyle(el);
        const data: AnalyzedElement = {
            id: `ana-${idx}`,
            rect,
            tagName: el.tagName.toLowerCase(),
            computed: style
        };

        // --- LAYOUT ANALYSIS ---
        if (activeFilter === 'layout') {
            const display = style.display;
            if (display === 'flex' || display === 'inline-flex' || display === 'grid') {
                data.display = display;
                data.flexGap = style.gap !== 'normal' ? style.gap : '0px';
                data.justify = style.justifyContent;
                data.align = style.alignItems;
                results.push(data);
            }
        }

        // --- TEXT ANALYSIS ---
        if (activeFilter === 'text') {
            // Only process if it has direct text content or is a header
            if (el.children.length === 0 && el.textContent?.trim().length) {
                const fontSize = parseFloat(style.fontSize);
                const lineHeightPx = parseFloat(style.lineHeight === 'normal' ? String(fontSize * 1.2) : style.lineHeight);
                
                data.fontSize = `${Math.round(fontSize)}px`;
                data.lineHeight = parseFloat((lineHeightPx / fontSize).toFixed(2));
                data.charCount = el.textContent.length;

                // Contrast Check
                const colorHex = rgbToHex(style.color);
                const bgHex = rgbToHex(getVisibleBackgroundColor(el));
                const ratio = getContrastRatio(bgHex, colorHex);
                const status = getWCAGStatus(ratio);
                
                data.contrast = { ratio, status: status.label as any };
                results.push(data);
            }
        }

        // --- INTERACTION ANALYSIS ---
        if (activeFilter === 'interact') {
            const isClickable = el.tagName === 'BUTTON' || el.tagName === 'A' || el.tagName === 'INPUT' || el.getAttribute('tabindex');
            
            if (isClickable && style.pointerEvents !== 'none') {
                data.tabIndex = focusOrderIndex++;
                // Touch Target Check (44px standard)
                if (rect.width < 44 || rect.height < 44) {
                    data.isTouchTargetUnsafe = true;
                }
                results.push(data);
            }
        }
    });

    setElements(results);
  }, [isActive, activeFilter]);

  // --- OBSERVERS ---
  useEffect(() => {
    if (!isActive) return;
    scanDOM();
    const observer = new MutationObserver(() => scanDOM());
    observer.observe(document.body, { childList: true, subtree: true, attributes: true });
    window.addEventListener('resize', scanDOM);
    window.addEventListener('scroll', scanDOM, true);
    return () => {
        observer.disconnect();
        window.removeEventListener('resize', scanDOM);
        window.removeEventListener('scroll', scanDOM, true);
    };
  }, [isActive, activeFilter, scanDOM]);

  // --- ESCAPE KEY HANDLER ---
  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
            if (selectedLesson) {
                setSelectedLesson(null);
            } else {
                onClose();
            }
        }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, selectedLesson, onClose]);

  if (!isActive) return null;

  return createPortal(
    <div id="anatomy-overlay" className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden font-sans">
        
        {/* --- GLOBAL GRID (Always Visible but subtle) --- */}
        <div className="absolute inset-0 w-full h-full max-w-7xl mx-auto px-6 lg:px-12 flex justify-between pointer-events-none opacity-[0.03]">
            {Array(12).fill(0).map((_, i) => (
                <div key={i} className="h-full w-full bg-pink-500 mx-2 first:ml-0 last:mr-0 border-x border-pink-600" />
            ))}
        </div>

        {/* --- ELEMENTS RENDERER --- */}
        {elements.map((el) => (
            <div 
                key={el.id}
                className="absolute pointer-events-auto group cursor-help transition-opacity duration-200"
                style={{
                    top: el.rect.top,
                    left: el.rect.left,
                    width: el.rect.width,
                    height: el.rect.height,
                }}
            >
                {/* --- MODE: LAYOUT --- */}
                {activeFilter === 'layout' && (
                    <div 
                        className="absolute inset-0 border-2 border-dashed border-purple-500 bg-purple-500/5 group-hover:bg-purple-500/10 flex items-start justify-between p-1"
                        onClick={() => {
                            // Smart Lesson Detection
                            const style = el.computed;
                            const boxShadow = style.boxShadow;
                            const hasHardShadow = boxShadow !== 'none' && (boxShadow.includes('0px 0px') || boxShadow.includes('0px )'));
                            const hasBorder = parseInt(style.borderWidth) > 0;
                            const isGlass = style.backdropFilter !== 'none' && style.backdropFilter !== undefined;
                            const padding = parseInt(style.paddingTop);

                            if (hasHardShadow) setSelectedLesson('shadow-physics');
                            else if (isGlass || hasBorder) setSelectedLesson('edge-treatment');
                            else if (padding >= 24) setSelectedLesson('negative-space');
                            else setSelectedLesson('flex');
                        }}
                    >
                        <div className="bg-purple-600 text-white text-[9px] font-bold px-1.5 py-0.5 uppercase tracking-wider flex items-center gap-1">
                            {el.display === 'flex' ? <ArrowRightLeft className="w-3 h-3" /> : <Layout className="w-3 h-3" />}
                            {el.display}
                        </div>
                        {el.flexGap !== '0px' && (
                             <div className="bg-white text-purple-600 border border-purple-600 text-[9px] font-bold px-1.5 py-0.5">
                                Gap: {el.flexGap}
                             </div>
                        )}
                        {/* Hover Details */}
                        <div className="absolute top-full left-0 mt-1 bg-black text-white p-2 text-[10px] hidden group-hover:block z-50 whitespace-nowrap shadow-xl">
                            <div>Justify: <span className="text-neo-pink">{el.justify}</span></div>
                            <div>Align: <span className="text-neo-cyan">{el.align}</span></div>
                        </div>
                    </div>
                )}

                {/* --- MODE: TEXT --- */}
                {activeFilter === 'text' && (
                    <div 
                        className={`absolute inset-0 border border-dashed ${el.contrast?.status === 'Fail' ? 'border-red-500 bg-red-500/10' : 'border-blue-400/30'}`}
                        onClick={() => setSelectedLesson(el.contrast?.status === 'Fail' ? 'contrast' : 'typography')}
                    >
                        {/* Typography Stats */}
                        <div className="absolute -top-3 left-0 flex gap-1">
                            <span className={`text-[9px] font-bold px-1.5 py-0.5 text-white ${el.contrast?.status === 'Fail' ? 'bg-red-600' : 'bg-blue-600'}`}>
                                {el.contrast?.status === 'Fail' ? <AlertTriangle className="w-3 h-3 inline mr-1" /> : ''}
                                AA: {el.contrast?.ratio.toFixed(1)}
                            </span>
                            {(el.lineHeight && (el.lineHeight < 1.2 || el.lineHeight > 2)) && (
                                <span className="text-[9px] font-bold px-1.5 py-0.5 bg-yellow-500 text-black">
                                    LH: {el.lineHeight} (Check)
                                </span>
                            )}
                        </div>
                        
                        {/* Measure Warning */}
                        {el.charCount && el.charCount > 75 && (
                             <div className="absolute bottom-0 right-0 bg-yellow-400 text-black text-[9px] font-bold px-1">
                                Wide: {el.charCount}ch
                             </div>
                        )}
                    </div>
                )}

                {/* --- MODE: INTERACT --- */}
                {activeFilter === 'interact' && (
                    <div 
                        className={`absolute inset-0 border-2 ${el.isTouchTargetUnsafe ? 'border-red-500 bg-red-500/20' : 'border-green-400/50'}`}
                        onClick={() => setSelectedLesson(el.isTouchTargetUnsafe ? 'touch' : 'touch')}
                    >
                        {/* Focus Order Badge */}
                        <div className="absolute -top-3 -left-3 w-6 h-6 rounded-full bg-black text-white border-2 border-white flex items-center justify-center text-xs font-bold shadow-md z-20">
                            {el.tabIndex}
                        </div>
                        
                        {/* Touch Target Warning */}
                        {el.isTouchTargetUnsafe && (
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <div className="bg-red-600 text-white text-[9px] font-bold px-2 py-1 shadow-lg transform rotate-12">
                                    TOO SMALL (&lt;44px)
                                </div>
                            </div>
                        )}

                        {/* Dimensions */}
                        <div className="absolute bottom-0 left-0 bg-white text-black text-[9px] font-mono px-1 opacity-0 group-hover:opacity-100">
                            {Math.round(el.rect.width)}x{Math.round(el.rect.height)}
                        </div>
                    </div>
                )}
            </div>
        ))}
        
        {/* --- DASHBOARD CONTROLS --- */}
        <div className="fixed bottom-6 right-6 z-[10000] pointer-events-auto flex flex-col gap-2 animate-in slide-in-from-bottom">
            <div className="bg-black text-white p-4 border-2 border-white shadow-[4px_4px_0px_#FD4D94] w-64">
                <div className="flex items-center gap-2 mb-3 border-b border-white/20 pb-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="font-black uppercase tracking-widest text-xs">Anatomy Mode</span>
                </div>
                
                {/* Filter Toggles */}
                <div className="flex bg-white/10 p-1 rounded gap-1 mb-3">
                    <button 
                        onClick={() => setActiveFilter('layout')}
                        className={`flex-1 py-1 text-[10px] font-bold uppercase flex items-center justify-center gap-1 ${activeFilter === 'layout' ? 'bg-neo-pink text-white shadow-sm' : 'hover:bg-white/10 text-gray-400'}`}
                    >
                        <Layout className="w-3 h-3" /> Layout
                    </button>
                    <button 
                        onClick={() => setActiveFilter('text')}
                        className={`flex-1 py-1 text-[10px] font-bold uppercase flex items-center justify-center gap-1 ${activeFilter === 'text' ? 'bg-neo-pink text-white shadow-sm' : 'hover:bg-white/10 text-gray-400'}`}
                    >
                        <Type className="w-3 h-3" /> Text
                    </button>
                    <button 
                        onClick={() => setActiveFilter('interact')}
                        className={`flex-1 py-1 text-[10px] font-bold uppercase flex items-center justify-center gap-1 ${activeFilter === 'interact' ? 'bg-neo-pink text-white shadow-sm' : 'hover:bg-white/10 text-gray-400'}`}
                    >
                        <Fingerprint className="w-3 h-3" /> Touch
                    </button>
                </div>

                <div className="text-[10px] space-y-1 font-mono opacity-80 min-h-[40px]">
                    {activeFilter === 'layout' && "Scanning for Flexbox, Grid, gaps, and structural containers."}
                    {activeFilter === 'text' && "Analyzing vertical rhythm, contrast ratios (AA/AAA), and line lengths."}
                    {activeFilter === 'interact' && "Checking touch targets (>44px) and keyboard focus order."}
                </div>
                
                <button 
                    onClick={onClose}
                    className="mt-3 w-full bg-neo-pink text-white text-xs font-bold uppercase py-2 hover:bg-white hover:text-neo-pink transition-colors"
                >
                    Exit Mode (ESC)
                </button>
            </div>
        </div>

        {/* --- PRO LESSON MODAL --- */}
        {selectedLesson && (
            <ProLessonModal type={selectedLesson} onClose={() => setSelectedLesson(null)} />
        )}

    </div>,
    document.body
  );
};
