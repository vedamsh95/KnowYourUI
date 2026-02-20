import React from 'react';
import { TextureConfig } from '../../types';
import { getMuiButtonSx, getComponentStyles, getRenderMode } from './utils';
import Button from '@mui/material/Button';
import { Loader2 } from 'lucide-react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface NeoProps {
    config: TextureConfig;
    id?: string;
    className?: string;
    style?: React.CSSProperties;
    children?: React.ReactNode;
    onClick?: () => void;
    variant?: 'primary' | 'secondary' | 'surface' | 'destructive' | 'link' | 'ghost' | 'outline';
    size?: 'xs' | 's' | 'm' | 'l' | 'xl';
    loading?: boolean;
    disabled?: boolean;
}

export const NeoButton: React.FC<NeoProps> = ({
    config,
    className = '',
    children,
    variant = 'primary',
    size = 'm',
    loading = false,
    disabled = false,
    style,
    onClick,
    id
}) => {
    // Merge Global Config with Instance Overrides if ID is provided
    const activeConfig = id && config.overrides?.[id]
        ? { ...config, ...config.overrides[id] }
        : config;

    let bg = activeConfig.colors.primary;
    let textColor = activeConfig.colors.surface;
    let border = 'none';

    // Color Logic
    if (variant === 'secondary') {
        bg = activeConfig.colors.secondary;
        textColor = activeConfig.colors.text;
    }
    if (variant === 'surface' || variant === 'ghost') {
        bg = 'transparent';
        textColor = activeConfig.colors.text;
    }
    if (variant === 'destructive') {
        bg = '#ef4444'; // Tailwind red-500
        textColor = '#ffffff';
    }
    if (variant === 'link') {
        bg = 'transparent';
        textColor = activeConfig.colors.primary;
        // Text decoration underline handled in style
    }
    if (variant === 'outline') {
        bg = 'transparent';
        textColor = activeConfig.colors.primary;
        border = `2px solid ${activeConfig.colors.primary}`;
    }

    const mode = getRenderMode(activeConfig.buttonStyle);

    if (mode === 'holographic') textColor = '#FFFFFF';
    if (mode === 'glass') textColor = activeConfig.colors.text;
    if (mode === 'pixel' && variant !== 'surface') textColor = '#000000';
    if (mode === 'material') textColor = activeConfig.colors.surface;

    // Size Logic
    const paddingMap = {
        xs: '0.25rem 0.5rem',
        s: '0.5rem 1rem',
        m: '0.75rem 1.5rem',
        l: '1rem 2rem',
        xl: '1.25rem 2.5rem'
    };
    const fontSizeMap = {
        xs: '0.75rem',
        s: '0.875rem',
        m: '1rem',
        l: '1.125rem',
        xl: '1.25rem'
    };

    // --- PHYSICS: MAGNETIC EFFECT ---
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const physics = activeConfig.physics?.buttons || { mass: 1, tension: 170, friction: 26, magnetic: 0 };
    const springConfig = { damping: physics.friction, stiffness: physics.tension, mass: physics.mass };

    const springX = useSpring(x, springConfig);
    const springY = useSpring(y, springConfig);

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (physics.magnetic === 0 || disabled) return;

        const rect = e.currentTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const distanceX = e.clientX - centerX;
        const distanceY = e.clientY - centerY;

        // Apply magnetic strength factor (0 to 1 mapping to pixels)
        const moveX = distanceX * physics.magnetic * 0.5;
        const moveY = distanceY * physics.magnetic * 0.5;

        x.set(moveX);
        y.set(moveY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    if (activeConfig.techStack === 'mui') {
        // ... existing MUI logic (skip physics for now or wrap) ...
        // For brevity, applying physics primarily to the Default implementation first
        const sx = getMuiButtonSx(activeConfig, bg, textColor);
        let muiVariant: "text" | "outlined" | "contained" = "contained";
        if (activeConfig.buttonStyle === 'outline') muiVariant = "outlined";
        if (activeConfig.buttonStyle === 'ghost' || variant === 'link') muiVariant = "text";

        const finalSx = {
            // ... existing
            ...sx,
            ...style,
            opacity: disabled ? 0.5 : 1,
            pointerEvents: disabled || loading ? 'none' : 'auto'
        };

        // Wrap MUI in motion for physics if enabled? 
        // For now, let's keep MUI standard.
        return (
            <Button
                onClick={onClick}
                sx={finalSx}
                className={className}
                variant={muiVariant}
                disabled={disabled || loading}
                disableElevation={activeConfig.shadowOffset === 0 && activeConfig.buttonStyle !== 'brutal'}
            >
                {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {children}
            </Button>
        );
    }

    // --- DEFAULT (Tailwind/CSS) ---
    const systemStyles = getComponentStyles(activeConfig, activeConfig.buttonStyle, bg, true);

    // Specific Override for Tailwind Button default
    if (activeConfig.buttonStyle === 'tailwind' && variant === 'primary') {
        systemStyles.backgroundColor = activeConfig.colors.primary;
        systemStyles.color = '#FFFFFF';
    }

    return (
        <motion.button
            onClick={onClick}
            disabled={disabled || loading}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                x: springX,
                y: springY,
                ...systemStyles,
                borderRadius: `${activeConfig.buttonBorderRadius}px`,
                padding: paddingMap[size],
                fontSize: fontSizeMap[size],
                backgroundColor: style?.backgroundColor || (variant === 'outline' ? 'transparent' : systemStyles.backgroundColor),
                border: variant === 'outline' ? border : systemStyles.border,
                color: (mode === 'outline' || mode === 'ghost') ? systemStyles.color : (activeConfig.buttonStyle === 'tailwind' && variant === 'primary' ? '#FFFFFF' : textColor),
                ...(activeConfig.transform ? {
                    transform: `rotate(${activeConfig.transform.rotate}deg) scale(${activeConfig.transform.scale}) skew(${activeConfig.transform.skewX}deg, ${activeConfig.transform.skewY}deg)`
                } : {}),
                ...style
            }}
            className={`
                flex items-center justify-center
                font-bold transition-all
                disabled:opacity-50 disabled:cursor-not-allowed
                active:scale-95 disabled:active:scale-100
                ${variant === 'link' ? 'hover:underline' : ''}
                ${className}
            `}
        >
            {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            {children}
        </motion.button>
    );
};
