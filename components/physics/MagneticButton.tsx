import React, { useRef, useState } from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion';

interface MagneticButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    className?: string; // Additional classes

    // Physics Config
    magneticStrength?: number; // How far it pulls (e.g. 0.5 = half distance)
    springStiffness?: number;
    springDamping?: number;
    mass?: number;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
    children,
    onClick,
    className = "",
    magneticStrength = 0.5, // 0 to 1 ideally, or multiplier
    springStiffness = 150,
    springDamping = 15,
    mass = 0.5
}) => {
    const ref = useRef<HTMLDivElement>(null);

    // Motion Values for position
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Smooth Spring Physics
    const springConfig = { damping: springDamping, stiffness: springStiffness, mass: mass };
    const springX = useSpring(x, springConfig);
    const springY = useSpring(y, springConfig);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;

        const { clientX, clientY } = e;
        const { left, top, width, height } = ref.current.getBoundingClientRect();

        const centerX = left + width / 2;
        const centerY = top + height / 2;

        const distanceX = clientX - centerX;
        const distanceY = clientY - centerY;

        // Apply magnetic pull based on strength
        x.set(distanceX * magneticStrength);
        y.set(distanceY * magneticStrength);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x: springX, y: springY }}
            onClick={onClick}
            className={`cursor-pointer inline-flex items-center justify-center relative touch-none select-none ${className}`}
            whileTap={{ scale: 0.95 }}
        >
            {children}
        </motion.div>
    );
};
