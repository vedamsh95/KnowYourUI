import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

interface XYPadProps {
    x: number; // 0 to 1
    y: number; // 0 to 1
    onChange: (x: number, y: number) => void;
    label?: string;
    className?: string;
}

export const XYPad: React.FC<XYPadProps> = ({ x, y, onChange, label, className }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);

    const handlePointerDown = (e: React.PointerEvent) => {
        setIsDragging(true);
        updateFromPointer(e);
    };

    const handlePointerMove = (e: React.PointerEvent) => {
        if (isDragging) {
            updateFromPointer(e);
        }
    };

    const handlePointerUp = () => {
        setIsDragging(false);
    };

    const updateFromPointer = (e: React.PointerEvent) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const newX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const newY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
        onChange(newX, newY); // Invert Y if needed, but standard is top-left 0,0
    };

    // Global pointer up to catch releases outside
    useEffect(() => {
        if (isDragging) {
            window.addEventListener('pointerup', handlePointerUp);
            return () => window.removeEventListener('pointerup', handlePointerUp);
        }
    }, [isDragging]);

    return (
        <div className={`space-y-2 ${className}`}>
            {label && (
                <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
                    <span>{label}</span>
                    <span className="font-mono text-neo-pink">{x.toFixed(2)}, {y.toFixed(2)}</span>
                </div>
            )}
            <div
                ref={containerRef}
                className="relative w-full aspect-square bg-slate-900 border border-white/10 rounded-xl overflow-hidden cursor-crosshair touch-none shadow-inner"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
            >
                {/* Grid Lines */}
                <div className="absolute inset-0 bg-grid-white/[0.05]" />
                <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
                    <div className="w-full h-px bg-white" />
                    <div className="h-full w-px bg-white absolute" />
                </div>

                {/* The Handle */}
                <div
                    className="absolute w-6 h-6 bg-neo-pink rounded-full shadow-[0_0_15px_#FD4D94] border-2 border-white -ml-3 -mt-3 pointer-events-none transform transition-transform duration-75"
                    style={{
                        left: `${x * 100}%`,
                        top: `${y * 100}%`,
                        transform: `scale(${isDragging ? 1.2 : 1})`
                    }}
                />
            </div>
            <div className="flex justify-between text-[10px] text-white/30 uppercase font-mono">
                <span>Weight (X)</span>
                <span>Slant (Y)</span>
            </div>
        </div>
    );
};
