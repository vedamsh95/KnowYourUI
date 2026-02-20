import React, { useRef, useEffect, useState } from 'react';
import { motion, useAnimation, useMotionValue } from 'framer-motion';
import { TextureConfig } from '../../types';
import { cn } from '../../utils';

// Variants: Classic, Reverse, Vertical, Wavy (simulated with y-offset), Fast
type MarqueeVariant = 'classic' | 'reverse' | 'vertical' | 'parallax' | 'fast' | 'interactive';

interface NeoMarqueeProps {
    config?: TextureConfig;
    children: React.ReactNode;
    variant?: MarqueeVariant;
    speed?: number; // Duration in seconds for one loop (default 20)
    pauseOnHover?: boolean;
    className?: string;
    direction?: 'left' | 'right' | 'up' | 'down';
}

export const NeoMarquee: React.FC<NeoMarqueeProps> = ({
    config,
    children,
    variant = 'classic',
    speed = 20,
    pauseOnHover = true,
    className,
    direction: propDirection
}) => {
    // Determine effective direction based on variant
    let effectiveDirection = propDirection || 'left';
    let effectiveSpeed = speed;

    if (variant === 'reverse') effectiveDirection = 'right';
    if (variant === 'vertical') effectiveDirection = 'up';
    if (variant === 'fast') effectiveSpeed = speed / 2;

    const containerRef = useRef<HTMLDivElement>(null);
    const [contentSize, setContentSize] = useState(0); // Width or Height depending on direction

    // Measure content
    useEffect(() => {
        if (containerRef.current) {
            // In a real implementation we might need a ResizeObserver on the content track
            // For now, we assume simple text/items and duplicate enough times.
            // But to do infinite scroll correctly with Framer Motion, we need to know the 'repeat' length.
            // We'll trust the parent or use a simple heuristic: 100% transform.
        }
    }, [children]);

    const isVertical = effectiveDirection === 'up' || effectiveDirection === 'down';

    // Animation Controls
    const controls = useAnimation();

    useEffect(() => {
        const start = effectiveDirection === 'left' || effectiveDirection === 'up' ? 0 : -100;
        const end = effectiveDirection === 'left' || effectiveDirection === 'up' ? -100 : 0;

        controls.start({
            x: isVertical ? 0 : [start + "%", end + "%"],
            y: isVertical ? [start + "%", end + "%"] : 0,
            transition: {
                ease: "linear",
                duration: effectiveSpeed,
                repeat: Infinity,
            }
        });
    }, [effectiveDirection, effectiveSpeed, isVertical, controls]);

    return (
        <div
            className={cn(
                "overflow-hidden relative flex select-none",
                isVertical ? "flex-col h-full max-h-[400px]" : "flex-row w-full",
                className
            )}
            onMouseEnter={() => pauseOnHover && controls.stop()} // Note: simply stopping framer motion might snap, 'type: tween' is cleaner but let's see
            onMouseLeave={() => pauseOnHover && controls.start({
                x: isVertical ? 0 : [effectiveDirection === 'left' ? "0%" : "-100%", effectiveDirection === 'left' ? "-100%" : "0%"], // Simplified restart
                y: isVertical ? [effectiveDirection === 'up' ? "0%" : "-100%", effectiveDirection === 'up' ? "-100%" : "0%"] : 0,
                transition: { ease: "linear", duration: effectiveSpeed, repeat: Infinity }
            })}
        >
            {/* We duplicate content 2-4 times to ensure seamless infinite scroll */}
            {[0, 1, 2, 3].map((i) => (
                <motion.div
                    key={i}
                    animate={controls}
                    className={cn(
                        "flex shrink-0 items-center justify-around gap-8",
                        isVertical ? "flex-col min-h-full py-4" : "flex-row min-w-full px-4",
                        variant === 'parallax' && i % 2 === 0 ? "opacity-50 scale-90" : "opacity-100" // Simple parallax fake
                    )}
                >
                    {children}
                </motion.div>
            ))}

            {/* Gradient Masks */}
            {!isVertical && (
                <>
                    <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black/20 to-transparent z-10 pointer-events-none" />
                    <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-black/20 to-transparent z-10 pointer-events-none" />
                </>
            )}
            {isVertical && (
                <>
                    <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-black/20 to-transparent z-10 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-black/20 to-transparent z-10 pointer-events-none" />
                </>
            )}
        </div>
    );
};
