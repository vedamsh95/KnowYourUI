import React from 'react';

interface VariableTextProps {
    text: string;
    weight: number; // 100-900
    slant: number; // -10 to 0 (or whatever the font supports)
    className?: string;
    as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
}

export const VariableText: React.FC<VariableTextProps> = ({
    text,
    weight,
    slant,
    className = "",
    as: Component = 'div'
}) => {
    return (
        <Component
            className={`transition-all duration-75 ease-linear ${className}`}
            style={{
                fontVariationSettings: `'wght' ${weight}, 'slnt' ${slant}`,
                // Fallback for non-variable fonts if needed, though we primarily want to showcase the variable nature
                fontWeight: weight,
                fontStyle: slant < 0 ? 'italic' : 'normal'
            }}
        >
            {text}
        </Component>
    );
};
