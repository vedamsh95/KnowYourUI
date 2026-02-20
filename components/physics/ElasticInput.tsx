import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';
import { TextureConfig } from '../../types';
import { cn } from '../../utils'; // Assuming cn utility exists, adjust if needed


interface ElasticInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onAnimationStart' | 'onDragStart' | 'onDragEnd' | 'onDrag' | 'ref'> {
    config?: TextureConfig; // Standard config if needed
    glowIntensity?: number; // 0 to 1
    elasticity?: number; // Scale factor on type
    shakeStrength?: number; // Shake distance on error
    spotlightSize?: number; // Pixel radius
    status?: 'default' | 'error' | 'success';
    iconLeft?: React.ReactNode;
}

export const ElasticInput: React.FC<ElasticInputProps> = ({
    className,
    glowIntensity = 0.5,
    elasticity = 0.1,
    shakeStrength = 0,
    spotlightSize = 200,
    status = 'default',
    iconLeft,
    ...props
}) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const [isThinking, setIsThinking] = useState(false);

    // Mouse Tracking for Spotlight
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    // Elastic Typing Animation
    const [scale, setScale] = useState(1);

    const handleKeyDown = () => {
        // Quick scale up
        setScale(1 + elasticity);
        // Reset after short delay
        setTimeout(() => setScale(1), 100);
    };

    // Error Shake (if shakeStrength > 0 and status is error)
    // We can use a key prop to trigger re-render animation, or just animate logic
    const xShake = status === 'error' && shakeStrength > 0 ? [0, -shakeStrength, shakeStrength, -shakeStrength, shakeStrength, 0] : 0;


    return (
        <motion.div
            className={cn("relative group rounded-xl p-[1px] overflow-hidden transition-all", className)}
            onMouseMove={handleMouseMove as any}
            animate={{ x: xShake }}
            transition={{ type: "spring", stiffness: 500, damping: 20 }}
        >
            {/* Spotlight Gradient Background */}
            <motion.div
                className="absolute inset-0 z-0 transition-opacity duration-300 pointer-events-none"
                style={{
                    opacity: glowIntensity,
                    background: useMotionTemplate`
                        radial-gradient(
                            ${spotlightSize}px circle at ${mouseX}px ${mouseY}px,
                            rgba(147, 51, 234, 0.5),
                            transparent 80%
                        )
                    `,
                }}
            />

            {/* Base Background (Dark) */}
            <div className="absolute inset-[1px] bg-slate-950/90 rounded-[10px] z-0" />

            {/* Input Container */}
            <div className="relative z-10 flex items-center px-4 bg-transparent rounded-[10px] h-12">
                {iconLeft && <div className="mr-3 text-slate-400">{iconLeft}</div>}

                <motion.input
                    ref={inputRef}
                    {...props}
                    onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                        handleKeyDown();
                        props.onKeyDown?.(e);
                    }}
                    animate={{ scale }}
                    transition={{ type: "spring", stiffness: 500, damping: 15 }}
                    className="w-full bg-transparent border-none outline-none text-white placeholder:text-slate-500 font-medium"
                />
            </div>
        </motion.div>
    );
};
