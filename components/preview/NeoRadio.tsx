import React from 'react';
import { TextureConfig } from '../../types';
import { getComponentStyles } from './utils';
import Radio from '@mui/material/Radio';

interface NeoRadioProps {
    config: TextureConfig;
    checked?: boolean;
    onChange?: (checked: boolean) => void;
    label?: string;
    disabled?: boolean;
    id?: string;
    value?: string;
    name?: string;
}

export const NeoRadio: React.FC<NeoRadioProps> = ({
    config,
    checked = false,
    onChange,
    label,
    disabled = false,
    id
}) => {
    // Override logic
    const activeConfig = id && config.overrides?.[id]
        ? { ...config, ...config.overrides[id] }
        : config;

    // --- ADAPTER: MUI ---
    if (activeConfig.techStack === 'mui') {
        return (
            <div className={`flex items-center gap-2 ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}>
                <Radio
                    checked={checked}
                    onChange={(e) => onChange?.(e.target.checked)}
                    disabled={disabled}
                    sx={{
                        color: activeConfig.colors.text,
                        '&.Mui-checked': {
                            color: activeConfig.colors.primary,
                        },
                    }}
                />
                {label && <span className="text-sm font-medium">{label}</span>}
            </div>
        )
    }

    // --- DEFAULT: TAILWIND ---
    const styles = getComponentStyles(activeConfig, activeConfig.cardStyle, activeConfig.colors.surface, false);

    // Neumorphic Specifics
    if (activeConfig.cardStyle.includes('neu')) {
        styles.borderRadius = '50%'; // Radio Standard
        if (checked) {
            styles.boxShadow = `inset ${activeConfig.shadowOffset}px ${activeConfig.shadowOffset}px ${activeConfig.shadowOffset * 2}px #a3b1c6, inset -${activeConfig.shadowOffset}px -${activeConfig.shadowOffset}px ${activeConfig.shadowOffset * 2}px #ffffff`;
        } else {
            styles.boxShadow = `${activeConfig.shadowOffset}px ${activeConfig.shadowOffset}px ${activeConfig.shadowOffset * 2}px #a3b1c6, -${activeConfig.shadowOffset}px -${activeConfig.shadowOffset}px ${activeConfig.shadowOffset * 2}px #ffffff`;
        }
    }

    const handleClick = () => {
        if (!disabled) onChange?.(!checked);
    };

    return (
        <div
            className={`flex items-center gap-3 select-none ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer group'}`}
            onClick={handleClick}
        >
            <div
                className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200`}
                style={{
                    ...styles,
                    borderRadius: '50%',
                    border: activeConfig.cardStyle === 'outline' ? `2px solid ${activeConfig.colors.text}` : styles.border,
                }}
            >
                {/* Inner Dot */}
                <div
                    className={`rounded-full transition-all duration-200 ${checked ? 'w-3 h-3' : 'w-0 h-0'}`}
                    style={{ backgroundColor: activeConfig.colors.primary }}
                />
            </div>
            {label && (
                <span className="text-sm font-bold opacity-80 group-hover:opacity-100 transition-opacity">
                    {label}
                </span>
            )}
        </div>
    );
};
