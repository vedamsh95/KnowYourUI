import React, { useState, useEffect } from 'react';
import { TextureConfig } from '../types';
import { HandoffData } from '../data/handoff';
import { InspectorModal } from './Inspector';
import { useDesign } from '../context/DesignContext';
import { Check, Edit3 } from 'lucide-react';

interface ComponentWrapperProps {
    id: string; // Unique ID for modular design
    isEnabled: boolean; // Inspector Mode enabled
    config: TextureConfig;
    label: string;
    type?: 'box' | 'text' | 'system';
    handoff?: HandoffData;
    children?: React.ReactNode;
    trigger?: React.ReactNode;
    className?: string;
}

export const ComponentWrapper: React.FC<ComponentWrapperProps> = ({
    id,
    isEnabled,
    config,
    label,
    handoff,
    children,
    trigger,
    className = ''
}) => {
    const [isInspectorOpen, setIsInspectorOpen] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    // Context for Design Mode
    const { mode, selectedId, setSelectedId } = useDesign();
    const isDesignMode = mode === 'design';
    const isSelected = selectedId === id;

    useEffect(() => {
        if (!isEnabled) setIsInspectorOpen(false);
    }, [isEnabled]);

    const handleClick = (e: React.MouseEvent) => {
        // Priority: Design Mode > Inspector Mode > Normal Navigation

        if (isDesignMode) {
            e.preventDefault();
            e.stopPropagation();
            setSelectedId(id);
            return;
        }

        if (isEnabled || trigger) {
            e.preventDefault();
            e.stopPropagation();
            setIsInspectorOpen(true);
        }
    };

    // Design Mode Ring Color
    const getRingColor = () => {
        // User requested to remove the "pink box" ruining the feel. 
        // We'll keep it subtle or transparent, relying on the badge or side panel for feedback.
        if (isSelected) return 'border-transparent'; // Removed intrusive border
        if (isHovered && isDesignMode) return 'border-white/20 border-2 border-dashed'; // Subtle hover
        if (isHovered && isEnabled) return 'border-neo-pink border-2 border-dashed';
        return 'border-transparent';
    };

    return (
        <>
            <div
                onClickCapture={handleClick}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className={`relative transition-all duration-200 ${isDesignMode ? 'cursor-crosshair' : isEnabled ? 'cursor-help' : ''} ${trigger ? 'cursor-pointer' : ''} ${className}`}
            >
                {/* Visual Overlay for Modes */}
                {(isEnabled || isDesignMode) && !trigger && (
                    <div className={`absolute -inset-1 z-50 pointer-events-none rounded transition-all ${getRingColor()}`}>
                        {/* Label Badge - Hidden in Design Mode per user request */}
                        {isHovered && !isDesignMode && (
                            <div className={`absolute -top-3 left-0 text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider shadow-sm z-50 rounded flex items-center gap-1 bg-neo-pink`}>
                                {`Inspect: ${label}`}
                            </div>
                        )}

                        {/* Selection Indicator */}
                        {isSelected && isDesignMode && (
                            <div className="absolute -top-3 right-0 bg-black text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider shadow-sm z-50 rounded flex items-center gap-1">
                                <Check className="w-3 h-3" /> Selected
                            </div>
                        )}
                    </div>
                )}

                {trigger ? trigger : children}
            </div>

            {isInspectorOpen && handoff && (
                <InspectorModal
                    config={config}
                    handoff={handoff}
                    onClose={() => setIsInspectorOpen(false)}
                />
            )}
        </>
    );
};
