import React, { useRef, useState, useEffect } from 'react';
import { useDrag } from '@use-gesture/react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface TensionSliderProps {
    value?: number;
    min?: number;
    max?: number;
    onChange?: (val: number) => void;

    // Physics Config
    tension?: number; // Wire tension
    friction?: number; // Vibration decay
    mass?: number; // Thumb weight
    className?: string; // Container class
}

export const TensionSlider: React.FC<TensionSliderProps> = ({
    value = 50,
    min = 0,
    max = 100,
    onChange,
    tension = 200, // High stiffness
    friction = 10, // Low damping = more vibration
    mass = 1,
    className = ""
}) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [width, setWidth] = useState(0);

    // Thumb Position (0 to 1 progress)
    const progress = useMotionValue((value - min) / (max - min));

    // Vertical String Displacement
    const stringY = useMotionValue(0);

    // Physics for String: When released, it vibrates
    const springStringY = useSpring(stringY, { stiffness: tension, damping: friction, mass });

    useEffect(() => {
        if (containerRef.current) {
            setWidth(containerRef.current.offsetWidth);
        }
    }, []);

    // Gesture Handling
    const bind = useDrag(({ active, xy: [cx, cy] }) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();

        // Calculate progress based on X
        // Local X in container
        const localX = cx - rect.left;
        const newProgress = Math.max(0, Math.min(1, localX / rect.width));

        // Only update progress if dragging
        if (active) {
            progress.set(newProgress);
            const newValue = Math.round(min + newProgress * (max - min));
            onChange?.(newValue);

            // Vertical displacement (pulling the string)
            // Limit vertical pull to avoid breaking UI (e.g., +/- 50px)
            const verticalPull = Math.max(-50, Math.min(50, cy - (rect.top + rect.height / 2)));
            stringY.set(verticalPull);
        } else {
            // Released: Snap string back to 0
            stringY.set(0);
        }
    }, {
        filterTaps: true
    });

    // SVG Path Generator for the bent string
    // We need to map progress (0-1) to pixel X
    const pathD = useTransform([progress, springStringY], ([latestProgress, latestY]) => {
        const currentX = (latestProgress as number) * width;
        const currentY = (latestY as number);

        const centerY = 20; // Half height of 40px container
        const thumbY = centerY + currentY;

        // Prevent NaN during init
        if (isNaN(currentX) || isNaN(thumbY) || width === 0) return `M 0,${centerY} L ${width || 100},${centerY}`;

        return `M 0,${centerY} Q ${currentX},${thumbY} ${width},${centerY}`;
    });

    const leftPos = useTransform(progress, p => `${p * 100}%`);

    return (
        <div ref={containerRef} className={`relative h-10 w-full touch-none select-none flex items-center ${className}`}>
            {/* The String (SVG) */}
            <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none">
                <motion.path
                    d={pathD}
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    className="text-slate-500"
                    strokeLinecap="round"
                    style={{ stroke: 'currentColor' }} // Inherit color
                />
            </svg>

            {/* The Thumb */}
            {/* @ts-ignore - use-gesture bindings conflict with framer-motion types occasionally */}
            <motion.div
                {...bind()}
                className="absolute w-6 h-6 bg-white rounded-full shadow-lg border-2 border-blue-500 cursor-grab active:cursor-grabbing z-10 flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2"
                style={{
                    left: leftPos,
                    y: springStringY, // Thumb moves with the string pull
                    top: '50%'
                }}
            >
                <div className="w-2 h-2 bg-blue-500 rounded-full" />
            </motion.div>
        </div>
    );
};
