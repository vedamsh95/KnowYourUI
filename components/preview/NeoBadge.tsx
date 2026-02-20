import React from 'react';
import { TextureConfig } from '../../types';
import { X } from 'lucide-react';
import { getComponentStyles } from './utils';
import { motion } from 'framer-motion';

interface NeoBadgeProps {
    config: TextureConfig;
    children: React.ReactNode;
    variant?: 'neutral' | 'brand' | 'success' | 'warning' | 'error' | 'info';
    status?: 'solid' | 'outline' | 'soft';
    size?: 's' | 'm' | 'l';
    shape?: 'pill' | 'square';
    onDismiss?: () => void;
    className?: string;
    style?: React.CSSProperties;
}

export const NeoBadge: React.FC<NeoBadgeProps> = ({
    config,
    children,
    variant = 'neutral',
    status = 'solid',
    size = 'm',
    shape = 'pill',
    onDismiss,
    className = '',
    style
}) => {

    const getColors = () => {
        switch (variant) {
            case 'brand': return { bg: config.colors.primary, text: config.colors.surface };
            case 'success': return { bg: '#22c55e', text: '#ffffff' }; // Green-500
            case 'warning': return { bg: '#eab308', text: '#ffffff' }; // Yellow-500
            case 'error': return { bg: '#ef4444', text: '#ffffff' }; // Red-500
            case 'info': return { bg: '#3b82f6', text: '#ffffff' }; // Blue-500
            default: return { bg: config.colors.text, text: config.colors.background }; // Neutral
        }
    };

    const colors = getColors();
    let finalBg = colors.bg;
    let finalColor = colors.text;

    if (status === 'outline') {
        finalBg = 'transparent';
        finalColor = variant === 'neutral' ? config.colors.text : colors.bg;
    } else if (status === 'soft') {
        finalBg = variant === 'neutral' ? 'rgba(0,0,0,0.1)' : `${colors.bg}20`; // 20 = 12% opacity
        finalColor = variant === 'neutral' ? config.colors.text : colors.bg;
    }

    // Generate System Styles
    // We use 'flat' as default visual unless it's a specific texture, but for badges, getting the border/shadow from config is key.
    // If we want badges to look like "Glass", we should pass the config's visual style.
    // However, badges are often "flat" even in other systems.
    // Let's try to obey the buttonStyle or cardStyle? ButtonStyle is probably closer.
    const systemStyles = getComponentStyles(
        config,
        config.buttonStyle, // Use button style for badges as they are small interactables often
        status === 'solid' ? finalBg : undefined, // Only override BG if solid
        true // Treat as button-like for padding/border defaults (though we override padding)
    );

    // Override Border Radius based on shape prop
    const radius = shape === 'pill' ? '9999px' : `${config.borderRadius / 3}px`;



    // --- PHYSICS: COLLISION / DRAG ---
    // Simple drag physics for now. Collision detection requires a context provider (Phase 3).
    const physics = config.physics?.badges || { repellant: 0, stiffness: 0 };

    return (
        <motion.span
            drag={physics.repellant > 0}
            dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
            dragElastic={0.2}
            whileDrag={{ scale: 1.1, cursor: 'grabbing' }}
            whileHover={{ scale: 1.05 }}
            className={`
                inline-flex items-center gap-1 font-bold tracking-wide uppercase
                transition-colors duration-200 cursor-default
                ${className}
            `}
            style={{
                ...systemStyles,
                display: 'inline-flex', // Ensure motion works correctly
                fontSize: size === 's' ? '0.55rem' : size === 'l' ? '0.75rem' : '0.65rem',
                padding: shape === 'pill'
                    ? (size === 's' ? '0.15em 0.5em' : size === 'l' ? '0.35em 1em' : '0.25em 0.75em')
                    : (size === 's' ? '0.15em 0.35em' : size === 'l' ? '0.35em 0.75em' : '0.25em 0.5em'),
                borderRadius: radius,
                backgroundColor: finalBg,
                color: finalColor,
                border: status === 'outline' ? `1px solid ${finalColor}` : systemStyles.border,
                boxShadow: status === 'soft' || status === 'outline' ? 'none' : systemStyles.boxShadow,
                fontFamily: config.fontFamily,
                ...style
            }}
        >
            {children}
            {onDismiss && (
                <button
                    onClick={(e) => { e.stopPropagation(); onDismiss(); }}
                    className="ml-1 opacity-70 hover:opacity-100 cursor-pointer"
                >
                    <X size={12} />
                </button>
            )}
        </motion.span>
    );
};
