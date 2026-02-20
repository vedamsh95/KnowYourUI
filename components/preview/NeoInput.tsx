import React, { useState, useRef } from 'react';
import { TextureConfig } from '../../types';
import { getMuiInputSx, getComponentStyles } from './utils';
import TextField from '@mui/material/TextField';
import { Eye, EyeOff, Search } from 'lucide-react';
import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';
import { cn } from '../../utils';

interface NeoInputProps {
    config: TextureConfig;
    label?: string;
    placeholder?: string;
    value?: string;
    onChange?: (value: string) => void;
    variant?: 'outlined' | 'filled' | 'standard';
    type?: 'text' | 'password' | 'email' | 'number' | 'search' | 'tel' | 'url';
    iconLeft?: React.ReactNode;
    iconRight?: React.ReactNode;
    error?: boolean;
    helperText?: string;
    disabled?: boolean;
    readOnly?: boolean;
    id?: string;
    status?: 'default' | 'success' | 'warning' | 'error';
}

export const NeoInput: React.FC<NeoInputProps> = ({
    config,
    label,
    placeholder,
    value,
    onChange,
    variant = 'outlined',
    type = 'text',
    iconLeft, // e.g. <Search />
    iconRight,
    error,
    helperText,
    disabled,
    readOnly,
    id,
    status = 'default'
}) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';

    // Determine actual input type based on toggle
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

    // Merge Global Config with Instance Overrides
    const activeConfig = id && config.overrides?.[id]
        ? { ...config, ...config.overrides[id] }
        : config;

    const systemStyles = getComponentStyles(activeConfig, activeConfig.cardStyle, activeConfig.colors.surface);
    const isMui = activeConfig.techStack === 'mui';

    // Status / Error Logic
    const isError = error || status === 'error';
    const isSuccess = status === 'success';
    const isWarning = status === 'warning';

    let borderColor = activeConfig.borderWidth > 0 ? activeConfig.colors.text : `${activeConfig.colors.text}40`;
    if (isError) borderColor = '#EF4444'; // Red-500
    if (isSuccess) borderColor = '#22C55E'; // Green-500
    if (isWarning) borderColor = '#EAB308'; // Yellow-500

    let helperColor = activeConfig.colors.text;
    if (isError) helperColor = '#EF4444';
    if (isSuccess) helperColor = '#22C55E';
    if (isWarning) helperColor = '#EAB308';

    if (isMui) {
        return (
            <TextField
                label={label}
                variant={variant}
                fullWidth
                placeholder={placeholder}
                type={inputType}
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
                error={isError}
                color={isSuccess ? 'success' : (isWarning ? 'warning' : 'primary')}
                helperText={helperText}
                disabled={disabled}
                sx={{
                    ...getMuiInputSx(activeConfig),
                    '& .MuiOutlinedInput-root': {
                        '&.Mui-focused fieldset': {
                            borderColor: borderColor,
                        },
                        '& fieldset': {
                            borderColor: isSuccess || isWarning ? borderColor : undefined, // Apply static border for non-focus states if status is active
                        }
                    }
                }}
                InputProps={{
                    startAdornment: iconLeft ? <div className="mr-2 opacity-50">{iconLeft}</div> : undefined,
                    endAdornment: isPassword ? (
                        <div className="cursor-pointer opacity-50 hover:opacity-100" onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </div>
                    ) : (iconRight ? <div className="ml-2 opacity-50">{iconRight}</div> : undefined)
                }}
            />
        );
    }

    // --- PHYSICS: ELASTIC & SPOTLIGHT ---
    const physics = activeConfig.physics?.inputs || { elasticity: 0.1, shake: 0, glow: 0, spotlight: 0 };
    const inputRef = useRef<HTMLInputElement>(null);
    const [scale, setScale] = useState(1);

    // Spotlight Logic
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = ({ currentTarget, clientX, clientY }: React.MouseEvent) => {
        if (physics.spotlight === 0 && physics.glow === 0) return;
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    };

    const handleKeyDown = () => {
        if (physics.elasticity > 0) {
            setScale(1 + physics.elasticity);
            setTimeout(() => setScale(1), 100);
        }
    };

    // Shake Logic (if error)
    // We can use the 'shake' param to determine intensity
    const xShake = isError && physics.shake > 0
        ? [0, -physics.shake, physics.shake, -physics.shake, physics.shake, 0]
        : 0;

    const spotlightGradient = useMotionTemplate`
        radial-gradient(
            ${physics.spotlight}px circle at ${mouseX}px ${mouseY}px,
            ${activeConfig.colors.primary}40,
            transparent 80%
        )
    `;

    return (
        <motion.div
            className="w-full relative group rounded-xl"
            onMouseMove={handleMouseMove}
            animate={{ x: xShake }}
            transition={{ type: "spring", stiffness: 500, damping: 20 }}
            style={{
                // overflow: 'hidden' // Optional: might clip shadows
            }}
        >
            {/* Spotlight Overlay */}
            {(physics.spotlight > 0 || physics.glow > 0) && (
                <motion.div
                    className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-300 rounded-xl"
                    style={{
                        opacity: physics.glow > 0 ? physics.glow : 0.5,
                        background: spotlightGradient,
                    }}
                />
            )}

            {/* Label */}
            {label && (
                <label className="block mb-2 text-xs font-bold uppercase tracking-widest opacity-70 relative z-10"
                    style={{ fontFamily: activeConfig.fontFamily, color: helperColor !== activeConfig.colors.text ? helperColor : activeConfig.colors.text }}>
                    {label}
                </label>
            )}

            <div className="relative flex items-center z-10">
                {/* Left Icon */}
                {iconLeft && (
                    <div className="absolute left-3 z-10 opacity-50 pointer-events-none text-current" style={{ color: activeConfig.colors.text }}>
                        {iconLeft}
                    </div>
                )}

                {/* Input Field */}
                <motion.input
                    type={inputType}
                    ref={inputRef}
                    className="w-full outline-none transition-all duration-300"
                    placeholder={placeholder}
                    value={value}
                    disabled={disabled}
                    readOnly={readOnly}
                    onChange={(e) => onChange?.(e.target.value)}
                    onKeyDown={handleKeyDown}
                    animate={{ scale }}
                    transition={{ type: "spring", stiffness: 500, damping: 15 }}
                    style={{
                        ...systemStyles,
                        padding: '12px 16px',
                        paddingLeft: iconLeft ? '40px' : '16px',
                        paddingRight: (isPassword || iconRight) ? '40px' : '16px',
                        fontFamily: activeConfig.fontFamily,
                        color: activeConfig.colors.text,

                        // Variant Logic
                        backgroundColor: variant === 'filled'
                            ? `${activeConfig.colors.text}10`
                            : activeConfig.cardStyle.includes('glass') ? 'rgba(255,255,255,0.05)' : 'transparent',

                        border: variant === 'standard' ? 'none' : `1px solid ${activeConfig.colors.text}40`,
                        borderBottom: variant === 'standard' ? `2px solid ${activeConfig.colors.text}40` : undefined,
                        borderRadius: variant === 'standard' ? 0 : activeConfig.borderRadius,

                        borderColor: borderColor,
                        opacity: disabled ? 0.6 : 1,
                        cursor: disabled ? 'not-allowed' : 'text',
                    }}
                />

                {/* Right Icon / Password Toggle */}
                {(isPassword || iconRight) && (
                    <div className="absolute right-3 z-10 text-current" style={{ color: activeConfig.colors.text }}>
                        {isPassword ? (
                            <button onClick={() => setShowPassword(!showPassword)} className="opacity-50 hover:opacity-100 transition-opacity">
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        ) : (
                            <div className="opacity-50">{iconRight}</div>
                        )}
                    </div>
                )}
            </div>

            {/* Helper / Error Text */}
            {(helperText || isError) && (
                <p className={`text-xs mt-1 relative z-10 ${isError ? 'font-bold' : 'opacity-50'}`}
                    style={{ fontFamily: activeConfig.fontFamily, color: helperColor }}>
                    {helperText || (isError ? "Invalid input" : "")}
                </p>
            )}
        </motion.div>
    );
};
