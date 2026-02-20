import React from 'react';
import { TextureConfig } from '../../types';
import { getComponentStyles } from './utils';
import Checkbox from '@mui/material/Checkbox';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

interface NeoCheckboxProps {
    config: TextureConfig;
    checked?: boolean;
    indeterminate?: boolean;
    onChange?: (checked: boolean) => void;
    label?: string;
    disabled?: boolean;
    size?: 's' | 'm' | 'l';
    id?: string;
    style?: React.CSSProperties;
}

export const NeoCheckbox: React.FC<NeoCheckboxProps> = ({
    config,
    checked = false,
    indeterminate = false,
    onChange,
    label,
    disabled = false,
    size = 'm',
    id,
    style
}) => {
    // Override logic
    const activeConfig = id && config.overrides?.[id]
        ? { ...config, ...config.overrides[id] }
        : config;

    // --- ADAPTER: MUI ---
    if (activeConfig.techStack === 'mui') {
        const muiSize = size === 's' ? 'small' : size === 'l' ? 'medium' : 'medium'; // MUI only supports small/medium usually, mapping appropriately
        return (
            <div className={`flex items-center gap-2 ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}>
                <Checkbox
                    checked={checked}
                    indeterminate={indeterminate}
                    onChange={(e) => onChange?.(e.target.checked)}
                    disabled={disabled}
                    size={muiSize}
                    sx={{
                        color: activeConfig.colors.text,
                        '&.Mui-checked': {
                            color: activeConfig.colors.primary,
                        },
                        '&.MuiCheckbox-indeterminate': {
                            color: activeConfig.colors.primary,
                        },
                        transform: size === 'l' ? 'scale(1.2)' : 'none'
                    }}
                />
                {label && <span className={`font-medium ${size === 's' ? 'text-xs' : size === 'l' ? 'text-lg' : 'text-sm'}`}>{label}</span>}
            </div>
        );
    }

    // --- DEFAULT: TAILWIND ---
    const styles = getComponentStyles(activeConfig, activeConfig.cardStyle, activeConfig.colors.surface, false);

    // Neumorphic Specifics
    if (activeConfig.cardStyle.includes('neu')) {
        styles.borderRadius = '4px'; // Checkbox standard
        if (checked || indeterminate) {
            styles.boxShadow = `inset ${activeConfig.shadowOffset}px ${activeConfig.shadowOffset}px ${activeConfig.shadowOffset * 2}px #a3b1c6, inset -${activeConfig.shadowOffset}px -${activeConfig.shadowOffset}px ${activeConfig.shadowOffset * 2}px #ffffff`;
            styles.background = activeConfig.colors.primary; // Active State
            styles.color = '#fff';
        } else {
            styles.boxShadow = `${activeConfig.shadowOffset}px ${activeConfig.shadowOffset}px ${activeConfig.shadowOffset * 2}px #a3b1c6, -${activeConfig.shadowOffset}px -${activeConfig.shadowOffset}px ${activeConfig.shadowOffset * 2}px #ffffff`;
        }
    }

    // General Styles
    const boxSize = size === 's' ? 'w-4 h-4' : size === 'l' ? 'w-8 h-8' : 'w-6 h-6';
    const textSize = size === 's' ? 'text-xs' : size === 'l' ? 'text-lg' : 'text-sm';
    const iconSize = size === 's' ? 12 : size === 'l' ? 20 : 16;

    const handleClick = () => {
        if (!disabled) onChange?.(!checked);
    };

    // --- PHYSICS: JELLY MORPH ---
    // We'll use a simple scale animation for the "Jelly" feel on click
    const jellyTransition: any = { type: 'spring', stiffness: 700, damping: 15 };

    return (
        <motion.div
            className={`flex items-center gap-3 select-none ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer group'}`}
            onClick={handleClick}
            style={style}
            whileTap={{ scale: 0.85 }} // Press in
            transition={jellyTransition}
        >
            <motion.div
                className={`
                    ${boxSize} flex items-center justify-center transition-all duration-200
                    ${activeConfig.cardStyle === 'outline' ? 'border-2 border-current' : ''}
                `}
                style={{
                    ...styles,
                    backgroundColor: (checked || indeterminate) ? activeConfig.colors.primary : (activeConfig.cardStyle.includes('neu') ? activeConfig.colors.surface : 'transparent'),
                    border: activeConfig.cardStyle === 'outline' ? `2px solid ${activeConfig.colors.text}` : styles.border,
                }}
                animate={{
                    scale: checked ? [1, 1.2, 1] : 1,
                    rotate: checked ? [0, -10, 0] : 0
                }}
                transition={jellyTransition}
            >
                {indeterminate && <div className={`bg-white rounded-full ${size === 's' ? 'w-2 h-0.5' : size === 'l' ? 'w-4 h-1.5' : 'w-3 h-1'}`} />}
                {checked && !indeterminate && <Check size={iconSize} className="text-white" strokeWidth={4} />}
            </motion.div>
            {label && (
                <span className={`${textSize} font-bold opacity-80 group-hover:opacity-100 transition-opacity`}>
                    {label}
                </span>
            )}
        </motion.div>
    );
};
