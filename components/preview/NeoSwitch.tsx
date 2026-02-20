import { TextureConfig } from '../../types';
import { getComponentStyles } from './utils';
import Switch from '@mui/material/Switch';
import { Check, X } from 'lucide-react';
import { motion } from 'framer-motion';

interface NeoSwitchProps {
    config: TextureConfig;
    checked?: boolean;
    onChange?: (checked: boolean) => void;
    label?: string;
    disabled?: boolean;
    id?: string;
    icon?: React.ReactNode;
}

export const NeoSwitch: React.FC<NeoSwitchProps> = ({
    config,
    checked = false,
    onChange,
    label,
    disabled = false,
    id,
    icon
}) => {
    // Override logic
    const activeConfig = id && config.overrides?.[id]
        ? { ...config, ...config.overrides[id] }
        : config;

    // --- ADAPTER: MUI ---
    if (activeConfig.techStack === 'mui') {
        return (
            <div className={`flex items-center gap-2 ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}>
                <Switch
                    checked={checked}
                    onChange={(e) => onChange?.(e.target.checked)}
                    disabled={disabled}
                    color="primary"
                />
                {label && <span className="text-sm font-medium">{label}</span>}
            </div>
        )
    }

    // --- DEFAULT: TAILWIND ---
    const styles = getComponentStyles(activeConfig, activeConfig.cardStyle, activeConfig.colors.surface, false);

    // Neumorphic Specifics
    if (activeConfig.cardStyle.includes('neu')) {
        styles.borderRadius = '9999px';
        if (checked) {
            styles.boxShadow = `inset ${activeConfig.shadowOffset}px ${activeConfig.shadowOffset}px ${activeConfig.shadowOffset * 2}px #a3b1c6, inset -${activeConfig.shadowOffset}px -${activeConfig.shadowOffset}px ${activeConfig.shadowOffset * 2}px #ffffff`;
        } else {
            styles.boxShadow = `${activeConfig.shadowOffset}px ${activeConfig.shadowOffset}px ${activeConfig.shadowOffset * 2}px #a3b1c6, -${activeConfig.shadowOffset}px -${activeConfig.shadowOffset}px ${activeConfig.shadowOffset * 2}px #ffffff`;
        }
    }

    const handleClick = () => {
        if (!disabled) onChange?.(!checked);
    };

    // --- PHYSICS: JELLY MORPH ---
    const springConfig: any = { type: 'spring', stiffness: 500, damping: 30 };

    return (
        <motion.div
            className={`flex items-center gap-3 select-none ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer group'}`}
            onClick={handleClick}
            whileTap={{ scale: 0.95 }}
        >
            <div
                className="w-12 h-7 rounded-full relative transition-all duration-300 flex items-center px-1"
                style={{
                    ...styles,
                    borderRadius: '9999px',
                    backgroundColor: checked ? (activeConfig.cardStyle === 'neu-flat' ? activeConfig.colors.primary : styles.backgroundColor) : styles.backgroundColor,
                    border: activeConfig.cardStyle === 'outline' ? `2px solid ${activeConfig.colors.text}` : styles.border,
                }}
            >
                <motion.div
                    className="w-5 h-5 rounded-full shadow-md flex items-center justify-center overflow-hidden"
                    layout // Essential for smooth position changes
                    transition={springConfig}
                    style={{
                        backgroundColor: checked && activeConfig.cardStyle !== 'neu-flat' ? activeConfig.colors.primary : (activeConfig.cardStyle === 'neu-flat' ? '#fff' : activeConfig.colors.text),
                        // x: checked ? 20 : 0, // Using layout prop instead of manual transform for better physics
                        marginLeft: checked ? '20px' : '0px', // Simple layout driver
                        opacity: checked || activeConfig.cardStyle === 'neu-flat' ? 1 : 0.5,
                        color: checked ? '#fff' : activeConfig.colors.background
                    }}
                >
                    {icon ? (
                        <div className="p-1">{icon}</div>
                    ) : (
                        checked ? <Check size={12} strokeWidth={4} /> : <X size={12} strokeWidth={4} />
                    )}
                </motion.div>
            </div>
            {label && (
                <span className="text-sm font-bold opacity-80 group-hover:opacity-100 transition-opacity">
                    {label}
                </span>
            )}
        </motion.div>
    );
};
