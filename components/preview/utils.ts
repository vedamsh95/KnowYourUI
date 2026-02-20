
import { TextureConfig } from '../../types';

import { getContrastRatio } from '../../utils';

// --- UTILS ---
export const hexToRgba = (hex: string, alphaPercent: number): string => {
    const cleanHex = hex.replace('#', '');
    let r = 0, g = 0, b = 0;
    if (cleanHex.length === 3) {
        r = parseInt(cleanHex[0] + cleanHex[0], 16);
        g = parseInt(cleanHex[1] + cleanHex[1], 16);
        b = parseInt(cleanHex[2] + cleanHex[2], 16);
    } else if (cleanHex.length === 6) {
        r = parseInt(cleanHex.substring(0, 2), 16);
        g = parseInt(cleanHex.substring(2, 4), 16);
        b = parseInt(cleanHex.substring(4, 6), 16);
    }
    return `rgba(${r}, ${g}, ${b}, ${alphaPercent / 100})`;
};

// --- ADAPTER ENGINE: MATERIAL DESIGN 3 (M3) ---

// Helper: Generates M3 Soft Shadow based on "Offset" slider
// Helper: Generates M3 Shadows (Key Light + Ambient Light)
export const getM3Shadow = (elevation: number, color: string) => {
    if (elevation === 0) return 'none';

    // M3 Shadow Values (Approximate mapping from dp to pixels)
    // Key Light: Sharp, directional (offset y)
    // Ambient Light: Soft, diffuse (spread)
    const keyAlpha = 0.2 + (elevation * 0.02);
    const ambientAlpha = 0.1 + (elevation * 0.01);

    return `
        0px ${elevation}px ${elevation * 2}px ${hexToRgba(color, keyAlpha * 100)}, 
        0px ${Math.ceil(elevation / 2)}px ${elevation * 3}px ${hexToRgba(color, ambientAlpha * 100)}
    `;
};

// Helper: M3 State Layer (Overlay for Hover/Focus/Press)
// M3 uses an overlay with a specific opacity on top of the container color.
// Hover: 8%, Focus: 12%, Press: 12%, Drag: 16%
export const getM3StateLayer = (baseColor: string, state: 'hover' | 'focus' | 'press' | 'drag') => {
    const opacities = {
        hover: 8,
        focus: 12,
        press: 12,
        drag: 16
    };
    // Return a linear gradient that acts as an overlay
    return `linear-gradient(${hexToRgba(baseColor, opacities[state])}, ${hexToRgba(baseColor, opacities[state])})`;
};

// Helper: M3 Surface Tinting (Mixes Primary into Surface)
export const getM3Surface = (surfaceColor: string, primaryColor: string, elevation: number) => {
    // In M3, higher elevation = stronger primary tint
    if (elevation === 0) return surfaceColor;

    // M3 Tint Map (approximate)
    // Level 1 (1dp): 5%
    // Level 2 (3dp): 8%
    // Level 3 (6dp): 11%
    // Level 4 (8dp): 12%
    // Level 5 (12dp): 14%
    const tintOpacity = Math.min(14, 5 + (elevation * 0.8));

    return `linear-gradient(${hexToRgba(primaryColor, tintOpacity)}, ${hexToRgba(primaryColor, tintOpacity)}), ${surfaceColor}`;
};

// 1. M3 Button Adapter
export const getMuiButtonSx = (config: TextureConfig, bg: string, textColor: string) => {
    // M3 buttons are usually fully rounded (capsule) or slightly rounded (rounded-lg)
    // We enforce a minimum radius for M3 feel unless user explicitly wants square
    const m3Radius = config.buttonBorderRadius === 0 ? 4 : Math.max(24, config.buttonBorderRadius);
    const shadowColor = config.colors.shadow;

    const baseSx = {
        fontFamily: config.fontFamily,
        textTransform: 'none', // M3 uses sentence case
        fontSize: '1rem',
        fontWeight: 600,
        padding: '12px 24px',
        borderRadius: `${m3Radius}px`,
        transition: 'all 0.3s cubic-bezier(0.2, 0, 0, 1)', // Standard Material Easing
        letterSpacing: '0.01em',
    };

    // Interpreting styles for Material
    switch (config.buttonStyle) {
        case 'tailwind':
            return {
                ...baseSx,
                borderRadius: '0.5rem', // rounded-lg
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)', // shadow-md
                backgroundColor: config.colors.primary,
                color: '#FFFFFF',
                border: 'none',
                '&:hover': {
                    filter: 'brightness(0.95)',
                }
            };
        case 'material-3':
            // "Filled" / "Contained" Button in M3
            // Uses Primary Container color + OnPrimary text
            // State Layer: OnPrimary (White/Dark) opacity overlay
            const stateColor = config.colors.text; // Text color usually determines state layer color in M3

            return {
                ...baseSx,
                borderRadius: '24px', // Standard M3 pill
                backgroundColor: config.colors.primary,
                color: config.colors.surface,
                boxShadow: getM3Shadow(2, shadowColor), // Standard low elevation
                border: 'none',
                overflow: 'hidden', // Contain state layer
                '&:hover': {
                    boxShadow: getM3Shadow(4, shadowColor),
                    // Apply State Layer (Overlay) on top of primary color
                    backgroundImage: getM3StateLayer(stateColor, 'hover'),
                },
                '&:active': {
                    backgroundImage: getM3StateLayer(stateColor, 'press'),
                }
            };
        case 'outline':
            return {
                ...baseSx,
                border: `1px solid ${config.colors.text}`, // M3 outlines are thin
                color: config.colors.text,
                backgroundColor: 'transparent',
                '&:hover': {
                    backgroundColor: hexToRgba(config.colors.primary, 8), // Standard M3 8% tint
                    border: `1px solid ${config.colors.primary}`,
                },
                '&:active': {
                    backgroundColor: hexToRgba(config.colors.primary, 12), // Standard M3 12% Press
                }
            };
        case 'ghost':
            return {
                ...baseSx,
                color: config.colors.primary,
                backgroundColor: 'transparent',
                boxShadow: 'none',
                '&:hover': {
                    backgroundColor: hexToRgba(config.colors.primary, 8), // M3 Standard
                },
                '&:active': {
                    backgroundColor: hexToRgba(config.colors.primary, 12), // M3 Standard
                }
            };
        case 'glass':
            return {
                ...baseSx,
                transition: 'all 0.3s cubic-bezier(0.2, 0, 0, 1)', // M3 Standard Easing
                backgroundColor: hexToRgba(bg, 40),
                backdropFilter: `blur(${config.glassBlur}px)`,
                color: textColor,
                border: `1px solid ${hexToRgba(config.colors.text, 20)}`,
                boxShadow: getM3Shadow(config.shadowOffset, shadowColor),
                '&:hover': {
                    // M3: Glass needs a state layer too!
                    backgroundColor: hexToRgba(bg, 50),
                    backgroundImage: getM3StateLayer(textColor, 'hover'),
                    boxShadow: getM3Shadow(config.shadowOffset + 2, shadowColor),
                },
                '&:active': {
                    backgroundImage: getM3StateLayer(textColor, 'press'),
                }
            };
        case 'neu':
            return {
                ...baseSx,
                backgroundColor: bg,
                color: textColor,
                boxShadow: `-4px -4px 10px ${hexToRgba('#FFFFFF', 50)}, 4px 4px 10px ${hexToRgba(shadowColor, 10)}`,
                '&:active': {
                    boxShadow: `inset -2px -2px 5px ${hexToRgba('#FFFFFF', 50)}, inset 2px 2px 5px ${hexToRgba(shadowColor, 10)}`,
                }
            };
        case 'brutal':
            // "High Contrast" Button
            return {
                ...baseSx,
                transition: 'all 0.1s cubic-bezier(0.2, 0, 0, 1)', // Faster for brutalism
                borderRadius: `${config.buttonBorderRadius}px`,
                border: `2px solid ${config.colors.text}`,
                backgroundColor: bg,
                color: textColor,
                boxShadow: `${config.shadowOffset}px ${config.shadowOffset}px 0px ${shadowColor}`,
                '&:hover': {
                    transform: 'translate(-1px, -1px)',
                    boxShadow: `${config.shadowOffset + 1}px ${config.shadowOffset + 1}px 0px ${shadowColor}`,
                },
                '&:active': {
                    transform: 'translate(2px, 2px)', // Physical Press
                    boxShadow: 'none',
                }
            };
        case 'flat':
        default:
            // Default M3 Filled
            return {
                ...baseSx,
                backgroundColor: bg,
                color: textColor,
                boxShadow: getM3Shadow(config.shadowOffset, shadowColor), // Soft shadow
                border: 'none',
                '&:hover': {
                    backgroundColor: bg, // Keep base
                    backgroundImage: getM3StateLayer(textColor, 'hover'), // Add state layer
                    boxShadow: getM3Shadow(config.shadowOffset + 2, shadowColor),
                    filter: 'brightness(1.05)',
                },
                '&:active': {
                    backgroundImage: getM3StateLayer(textColor, 'press'),
                    boxShadow: getM3Shadow(config.shadowOffset, shadowColor),
                }
            };
    }
};

// 2. M3 Card Adapter
export const getMuiCardSx = (config: TextureConfig, bg: string) => {
    // Determine Elevation visual based on config
    const elevation = config.shadowOffset;
    const shadowColor = config.colors.shadow;

    const baseSx = {
        fontFamily: config.fontFamily,
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        color: config.colors.text,
        overflow: 'hidden',
        position: 'relative',
        padding: '24px',
        borderRadius: `${Math.max(12, config.borderRadius)}px`, // Default M3 radius
    };

    switch (config.cardStyle) {
        case 'tailwind':
            return {
                ...baseSx,
                backgroundColor: config.colors.surface,
                borderRadius: '0.5rem', // rounded-lg
                border: `1px solid ${hexToRgba(config.colors.text, 20)}`,
                boxShadow: `0 4px 6px -1px ${hexToRgba(shadowColor, 10)}, 0 2px 4px -1px ${hexToRgba(shadowColor, 6)}`, // shadow-md
                color: config.colors.text,
            };
        case 'material-3':
            return {
                ...baseSx,
                // M3 Elevated Card
                backgroundColor: getM3Surface(config.colors.surface, config.colors.primary, 1),
                borderRadius: '16px',
                boxShadow: getM3Shadow(3, shadowColor),
                border: 'none',
                transition: 'all 0.3s cubic-bezier(0.2, 0, 0, 1)',
                '&:hover': {
                    boxShadow: getM3Shadow(8, shadowColor), // Lift higher
                    // M3 Spec: Surface Tint increases + State Layer adds on top
                    backgroundImage: getM3StateLayer(config.colors.primary, 'hover'),
                    transform: 'translateY(-2px)'
                }
            };
        case 'outline':
            return {
                ...baseSx,
                backgroundColor: 'transparent',
                border: `1px solid ${config.colors.text}`,
                boxShadow: 'none',
                '&:hover': {
                    backgroundColor: hexToRgba(config.colors.surface, 50),
                }
            };

        case 'glass-frosted':
        case 'glass-clear':
            return {
                ...baseSx,
                transition: 'all 0.3s cubic-bezier(0.2, 0, 0, 1)', // M3 Standard Easing
                // M3 "Translucent" Surface
                backgroundColor: hexToRgba(config.colors.surface, config.surfaceOpacity || 60),
                backdropFilter: `blur(${config.glassBlur}px)`,
                // Thin, subtle border for glass definition
                border: `1px solid ${hexToRgba(config.colors.text, 10)}`,
                boxShadow: getM3Shadow(elevation, shadowColor),
                '&:hover': {
                    boxShadow: getM3Shadow(elevation + 6, shadowColor),
                    backgroundImage: getM3StateLayer(config.colors.text, 'hover'),
                }
            };

        case 'brutal':
        case 'retro':
        case 'pixel':
            // M3 "High Contrast" Mode
            return {
                ...baseSx,
                transition: 'all 0.1s cubic-bezier(0.2, 0, 0, 1)',
                backgroundColor: config.colors.surface,
                borderRadius: `${config.borderRadius}px`, // Allow sharp corners for brutal
                border: `2px solid ${config.colors.text}`,
                // We keep the soft shadow for M3 physics, or flatten it if it's purely pixel
                boxShadow: config.cardStyle === 'pixel'
                    ? `${elevation}px ${elevation}px 0px ${shadowColor}`
                    : getM3Shadow(elevation, shadowColor),
                '&:hover': {
                    transform: 'translate(-2px, -2px)',
                    boxShadow: config.cardStyle === 'pixel'
                        ? `${elevation + 2}px ${elevation + 2}px 0px ${shadowColor}`
                        : getM3Shadow(elevation + 4, shadowColor),
                },
                '&:active': {
                    transform: 'translate(0px, 0px)', // Physical Press (returns to origin)
                    boxShadow: config.cardStyle === 'pixel'
                        ? `0px 0px 0px ${shadowColor}`
                        : getM3Shadow(1, shadowColor),
                }
            };

        case 'neu-flat':
        case 'neu-pressed':
            // M3 "Soft" Interpretation
            return {
                ...baseSx,
                backgroundColor: config.colors.surface, // No tint, just pure surface
                // Simulated Neumorphic Light Source
                boxShadow: elevation > 0
                    ? `-4px -4px ${elevation * 2}px ${hexToRgba(config.colors.text, 5)}, 4px 4px ${elevation * 2}px ${hexToRgba(shadowColor, 30)}`
                    : 'none',
                border: 'none',
            };

        case 'clay-standard':
            // M3 "Clay" Interpretation (True 3D)
            const clayDepth = config.aestheticConfig?.claymorphism?.depth || 20;
            return {
                ...baseSx,
                backgroundColor: config.colors.surface,
                border: 'none',
                borderRadius: `${Math.max(24, config.borderRadius)}px`, // Clay needs curves
                boxShadow: `
                    inset ${clayDepth / 2}px ${clayDepth / 2}px ${clayDepth}px rgba(255,255,255,0.5), 
                    inset -${clayDepth / 2}px -${clayDepth / 2}px ${clayDepth}px rgba(0,0,0,0.05), 
                    ${elevation}px ${elevation}px ${clayDepth}px ${hexToRgba(shadowColor, 15)}
                `,
                transition: 'all 0.3s ease',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    // Lift the drop shadow, keep the inset (clay) fixed
                    boxShadow: `
                        inset ${clayDepth / 2}px ${clayDepth / 2}px ${clayDepth}px rgba(255,255,255,0.5), 
                        inset -${clayDepth / 2}px -${clayDepth / 2}px ${clayDepth}px rgba(0,0,0,0.05), 
                        ${elevation}px ${elevation + 10}px ${clayDepth + 10}px ${hexToRgba(shadowColor, 20)}
                    `,
                }
            };

        case 'bento':
        case 'soft':
        default:
            // Standard M3 Elevated Card (Toned Surface)
            return {
                ...baseSx,
                // M3 Surface Tinting: Mix primary into background based on elevation
                background: getM3Surface(config.colors.surface, config.colors.primary, elevation),
                border: 'none',
                // Soft, blurred shadows (Elevation)
                boxShadow: getM3Shadow(elevation, shadowColor),

                // Hover state for interactive cards (lifts up)
                '&:hover': {
                    boxShadow: getM3Shadow(elevation + 6, shadowColor),
                    transform: 'translateY(-2px)'
                }
            };
    }
};

// 3. M3 Navigation Adapter
export const getMuiNavSx = (config: TextureConfig, bg: string) => {
    const shadowColor = config.colors.shadow;
    // M3 Top App Bars
    const baseSx = {
        fontFamily: config.fontFamily,
        color: config.colors.text,
        transition: 'all 0.3s ease',
        boxShadow: 'none',
        borderBottom: `1px solid ${hexToRgba(config.colors.text, 10)}`,
    };

    if (config.navStyle === 'glass') {
        return {
            ...baseSx,
            backgroundColor: hexToRgba(bg, 70),
            backdropFilter: `blur(${config.glassBlur}px)`,
            position: 'absolute',
        };
    }

    if (config.navStyle === 'floating') {
        return {
            ...baseSx,
            backgroundColor: bg,
            top: 24,
            left: '5%',
            width: '90%',
            borderRadius: '99px',
            boxShadow: getM3Shadow(8, shadowColor),
            borderBottom: 'none',
        };
    }

    // Default / Solid
    return {
        ...baseSx,
        backgroundColor: getM3Surface(bg, config.colors.primary, 2), // Slight tint
    };
};

// 4. M3 Input Adapter
export const getMuiInputSx = (config: TextureConfig) => {
    return {
        fontFamily: config.fontFamily,
        '& .MuiOutlinedInput-root': {
            borderRadius: `${Math.max(4, config.borderRadius)}px`, // Standard curve
            backgroundColor: hexToRgba(config.colors.text, 5), // M3 Filled Input style background
            transition: 'all 0.2s ease',

            '& fieldset': {
                borderColor: 'transparent', // M3 Filled inputs don't have full borders usually
            },
            '&:hover fieldset': {
                borderColor: hexToRgba(config.colors.text, 20),
            },
            '&.Mui-focused fieldset': {
                borderColor: config.colors.primary, // Primary color on focus
                borderWidth: '2px',
            },
        },
        '& .MuiInputBase-input': {
            color: config.colors.text,
            padding: '16px',
        }
    };
};


// --- LOGIC ENGINE FOR STYLES (Tailwind/CSS - Fallback) ---
export const getRenderMode = (style: string): string => {
    if (style.includes('glass')) return 'glass';
    if (style.includes('neu')) return 'neu';
    if (style.includes('clay')) return 'clay';
    if (style === 'outline') return 'outline';
    if (style === 'ghost') return 'ghost';
    if (style === 'pixel') return 'pixel';
    if (style === 'holographic') return 'holographic';
    if (style === 'bento') return 'bento';
    if (style === 'material-3') return 'material';
    if (style === 'tailwind') return 'tailwind';
    if (['brutal', 'retro', 'bauhaus'].includes(style)) return 'brutal';
    return 'flat';
};

export const getComponentStyles = (
    config: TextureConfig,
    visualStyle: string,
    bgOverride: string | undefined, // Restored
    isButton: boolean = false
): any => { // Changed from React.CSSProperties to any to allow pseudo-selectors
    const { designSystem, colors, borderRadius, borderWidth, shadowOffset } = config;
    const shadowColor = config.colors.shadow; // Fixed access

    // Core Backgrounds
    const bg = bgOverride || (isButton ? config.colors.primary : config.colors.surface); // Use override if present
    const textColor = isButton ? config.colors.surface : config.colors.text;

    const mode = getRenderMode(visualStyle); // Restored

    // Helper to get raw color (for gradients)
    const rawBg = bg;
    const finalBg = hexToRgba(bg, config.surfaceOpacity || 100);

    // --- BASE STYLES ---
    const base: any = {
        padding: isButton ? '12px 24px' : '24px',
        color: textColor,
        fontFamily: config.fontFamily,
        transition: 'all 0.3s cubic-bezier(0.2, 0, 0, 1)', // M3 Standard Easing
        position: 'relative', // For pseudo-elements
        overflow: 'hidden', // Contain effects
        backgroundColor: finalBg,
        border: `${borderWidth}px solid transparent`,
        borderRadius: `${borderRadius}px`,
    };

    switch (mode) {
        case 'material':
            return {
                ...base,
                backgroundColor: hexToRgba(colors.surface, 100),
                borderRadius: '16px',
                border: 'none',
                // M3 Elevation 2
                boxShadow: `0px 3px 6px ${hexToRgba(colors.shadow, 15)}, 0px 2px 5px ${hexToRgba(colors.shadow, 10)}`,
            };

        case 'tailwind':
            return {
                ...base,
                backgroundColor: colors.surface,
                borderRadius: '8px', // rounded-lg
                border: `1px solid ${hexToRgba(colors.text, 20)}`,
                // shadow-md
                boxShadow: `0 4px 6px -1px ${hexToRgba(colors.shadow, 10)}, 0 2px 4px -1px ${hexToRgba(colors.shadow, 6)}`,
            };

        case 'brutal':
            const brutalConfig = config.aestheticConfig?.brutalism || { shadowPattern: 'solid' };
            const pattern = brutalConfig.shadowPattern;

            let shadowStyle = `${shadowOffset}px ${shadowOffset}px 0px ${colors.shadow}`;
            if (pattern === 'lines') {
                // Simulated striped shadow using double offset
                shadowStyle = `${shadowOffset / 2}px ${shadowOffset / 2}px 0px ${colors.text}, ${shadowOffset}px ${shadowOffset}px 0px ${colors.shadow}`;
            }
            // For dots, we might need a more complex background approach, skipping for now to keep it CSS-only simple

            return {
                ...base,
                backgroundColor: finalBg,
                border: `${borderWidth}px solid ${colors.text}`,
                boxShadow: shadowStyle,
            };

        case 'pixel':
            // Scanline logic linked to Retro config
            const retroConfig = config.aestheticConfig?.retro || { noiseOpacity: 10, pixelSize: 2 };
            const scanlines = retroConfig.scanlines || 0;
            const scanlineBg = scanlines > 0
                ? `repeating-linear-gradient(0deg, rgba(0,0,0,${scanlines / 200}), rgba(0,0,0,${scanlines / 200}) 1px, transparent 1px, transparent 2px),`
                : '';

            return {
                ...base,
                backgroundColor: rawBg, // Pixel art usually opaque
                backgroundImage: `${scanlineBg} linear-gradient(${rawBg}, ${rawBg})`,
                border: `${Math.max(2, borderWidth)}px solid ${colors.text}`,
                borderRadius: '0px', // Force sharp
                boxShadow: `${shadowOffset}px ${shadowOffset}px 0px ${colors.shadow}`,
            };

        case 'holographic':
            const holoBlur = config.aestheticConfig?.glassmorphism?.blur || 10;
            return {
                ...base,
                backgroundColor: finalBg,
                backgroundImage: `linear-gradient(135deg, ${hexToRgba(rawBg, 0.2)}, ${hexToRgba(colors.primary, 0.15)})`,
                backdropFilter: `blur(${holoBlur}px) hue-rotate(15deg)`,
                border: `1px solid ${colors.primary}`,
                borderRadius: `${borderRadius}px`,
                boxShadow: `0 0 ${shadowOffset + 5}px ${hexToRgba(colors.primary, 50)}`,
                color: colors.text
            };

        case 'bento':
            return {
                ...base,
                backgroundColor: rawBg,
                border: 'none',
                borderRadius: `${Math.max(24, borderRadius)}px`,
                boxShadow: `0 ${shadowOffset}px ${shadowOffset * 2}px -${shadowOffset / 2}px ${hexToRgba(colors.shadow, 10)}`,
            };

        case 'glass':
            const glassConfig = config.aestheticConfig?.glassmorphism || { blur: 16, saturation: 110, borderOpacity: 20 };
            const { chromaticAberration = 0, refraction = 0 } = glassConfig;

            // Chromatic Aberration: Split RGB channels using box-shadow
            const aberrationVal = chromaticAberration;
            const aberrationShadow = aberrationVal > 0
                ? `${aberrationVal}px 0 0 rgba(255,0,0,0.4), -${aberrationVal}px 0 0 rgba(0,0,255,0.4), `
                : '';

            return {
                ...base,
                transition: 'all 0.3s cubic-bezier(0.2, 0, 0, 1)', // M3 Standard Easing
                backgroundColor: hexToRgba(finalBg, 40), // Use finalBg here
                // Refraction adds subtle texture scaling or distortion (simulated via backdrop)
                backdropFilter: `blur(${glassConfig.blur}px) saturate(${glassConfig.saturation}%) contrast(${100 + refraction * 2}%)`,
                WebkitBackdropFilter: `blur(${glassConfig.blur}px) saturate(${glassConfig.saturation}%)`,
                border: `${Math.max(1, borderWidth)}px solid rgba(255, 255, 255, ${glassConfig.borderOpacity / 100})`,
                boxShadow: `${aberrationShadow} 0 8px 32px 0 ${hexToRgba(colors.shadow, 10)}`,
                '&:hover': {
                    // M3: Glass needs a state layer too!
                    backgroundColor: hexToRgba(finalBg, 50), // Use finalBg here
                    backgroundImage: getM3StateLayer(colors.text, 'hover'), // Use colors.text here
                    boxShadow: `${aberrationShadow} 0 8px 32px 0 ${hexToRgba(colors.shadow, 15)}`,
                },
                '&:active': {
                    backgroundImage: getM3StateLayer(colors.text, 'press'), // Use colors.text here
                }
            };

        case 'neu':
            const isPressed = visualStyle === 'neu-pressed' && isButton;
            // --- AESTHETIC CONFIG INTEGRATION ---
            const neuConfig = config.aestheticConfig?.neumorphism || { intensity: 50, shape: 'flat', lightSource: 135 };
            const { intensity, glowIntensity = 0 } = neuConfig;

            // Map intensity (0-100) to visual properties
            const dist = Math.max(2, Math.floor(intensity / 6)); // 2px to 16px
            const blur = dist * 2; // Blur is usually 2x distance
            const lightAlpha = Math.min(100, Math.floor(intensity + 20)); // Bright highlights
            const darkAlpha = Math.min(100, Math.floor(intensity / 3));  // Subtle shadows

            const lightShadow = hexToRgba('#FFFFFF', lightAlpha);
            const darkShadow = hexToRgba(colors.shadow, darkAlpha);

            // Pro: Glow (Color Bleed)
            const glowColor = colors.primary;
            const glow = glowIntensity > 0
                ? `, 0 0 ${glowIntensity * 2}px ${hexToRgba(glowColor, glowIntensity / 2)}`
                : '';

            return {
                ...base,
                backgroundColor: finalBg,
                border: borderWidth > 0 ? `${borderWidth}px solid ${colors.text}` : 'none',
                borderRadius: `${borderRadius}px`, // Neumorphism needs rounded corners usually
                boxShadow: isPressed
                    ? `inset ${dist}px ${dist}px ${blur}px ${darkShadow}, inset -${dist}px -${dist}px ${blur}px ${lightShadow}${glow}`
                    : `${dist}px ${dist}px ${blur}px ${darkShadow}, -${dist}px -${dist}px ${blur}px ${lightShadow}${glow}`,
            };

        case 'clay':
            const clayConfig = config.aestheticConfig?.claymorphism || { depth: 20 };
            const d = clayConfig.depth;
            const gloss = (clayConfig as any).gloss || 0; // Type assertion to bypass strict check if interface is lagging

            // Gloss is a white gradient overlay
            const glossGradient = gloss > 0
                ? `linear-gradient(135deg, rgba(255,255,255,${gloss / 100}) 0%, rgba(255,255,255,0) 60%),`
                : '';

            return {
                ...base,
                backgroundColor: finalBg,
                backgroundImage: glossGradient ? `${glossGradient} linear-gradient(${finalBg}, ${finalBg})` : 'none',
                border: 'none',
                borderRadius: `${Math.max(24, borderRadius)}px`,
                boxShadow: `
                inset ${d / 2}px ${d / 2}px ${d}px rgba(255,255,255,0.5), 
                inset -${d / 2}px -${d / 2}px ${d}px rgba(0,0,0,0.05), 
                ${shadowOffset}px ${shadowOffset}px ${d}px ${hexToRgba(colors.shadow, 15)}
            `,
            };

        case 'outline':
            return {
                ...base,
                backgroundColor: 'transparent',
                border: `${Math.max(2, borderWidth)}px solid ${bgOverride || colors.primary}`,
                color: bgOverride || colors.primary,
                boxShadow: 'none',
            };

        case 'ghost':
            return {
                ...base,
                backgroundColor: 'transparent',
                border: 'none',
                color: bgOverride || colors.primary,
                boxShadow: 'none',
            };

        case 'flat':
        default:
            return {
                ...base,
                backgroundColor: finalBg,
                border: borderWidth > 0 ? `${borderWidth}px solid ${colors.text}20` : 'none',
                boxShadow: 'none',
            };
    }
};

// --- CONFIG GENERATOR ---
export const generateConfigSnippet = (config: TextureConfig): string => {
    // --- Helper for shadow string generation ---
    const shadowString = getM3Shadow(config.shadowOffset, config.colors.shadow);

    if (config.techStack === 'mui') {
        return `// theme.js (MUI v5/v6)
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: '${getContrastRatio(config.colors.surface, '#000000') > 4.5 ? 'light' : 'dark'}',
    primary: {
      main: '${config.colors.primary}',
    },
    secondary: {
      main: '${config.colors.secondary}',
    },
    background: {
      default: '${config.colors.background}',
      paper: '${config.colors.surface}',
    },
    text: {
      primary: '${config.colors.text}',
    },
  },
  typography: {
    fontFamily: '"${config.fontFamily}", sans-serif',
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '${config.buttonBorderRadius}px',
          textTransform: 'none',
          boxShadow: '${config.buttonStyle === 'flat' ? 'none' : `0px ${Math.max(1, config.shadowOffset)}px ${Math.max(2, config.shadowOffset * 2)}px ${config.colors.shadow}20`}',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          borderRadius: '${config.borderRadius}px',
          boxShadow: '${shadowString}',
        },
      },
    },
  },
});`;
    }

    // Default: Tailwind Config
    return `// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['"${config.fontFamily}"', 'sans-serif'],
      },
      colors: {
        brand: {
          primary: '${config.colors.primary}',
          secondary: '${config.colors.secondary}',
          bg: '${config.colors.background}',
          surface: '${config.colors.surface}',
          text: '${config.colors.text}',
          shadow: '${config.colors.shadow}',
        },
      },
      borderRadius: {
        base: '${config.borderRadius}px',
        btn: '${config.buttonBorderRadius}px',
      },
      boxShadow: {
        'neo': '${config.shadowOffset}px ${config.shadowOffset}px 0px ${config.colors.shadow}',
        'soft': '${shadowString}',
      }
    },
  },
};`;
};

// --- DYNAMIC CODE GENERATOR ---
export const generateComponentCode = (id: string, config: TextureConfig): string | null => {
    // Only generating Tailwind/CSS code for now
    if (config.techStack === 'mui') return null;

    const { colors, borderRadius, buttonBorderRadius, borderWidth, shadowOffset, fontFamily } = config;

    switch (id) {
        case 'neo-button':
            return `// components/NeoButton.tsx
export const NeoButton = ({ children, variant = 'primary', ...props }) => {
  const baseStyles = "px-8 py-3 font-['\${fontFamily}'] font-bold uppercase text-sm transition-all";
  const variants = {

    primary: \`bg-[${colors.primary}] text-[${colors.surface}] border-[${borderWidth}px] border-[${colors.text}] shadow-[${shadowOffset}px_${shadowOffset}px_0px_${colors.shadow}] hover:translate-y-[-2px] hover:shadow-[${shadowOffset + 2}px_${shadowOffset + 2}px_0px_${colors.shadow}] active:translate-y-[2px] active:shadow-none\`,
    secondary: \`bg-[${colors.surface}] text-[${colors.text}] border-[${borderWidth}px] border-[${colors.text}] shadow-[${shadowOffset}px_${shadowOffset}px_0px_${colors.shadow}] hover:opacity-90\`,
    surface: \`bg-transparent text-[${colors.text}] hover:bg-[${colors.text}]/5\`
  };

  return (
    <button 
      className={\`\${baseStyles} rounded-[${buttonBorderRadius}px] \${variants[variant]}\`}
      {...props}
    >
      {children}
    </button>
  );
};`;

        case 'neo-input':
            return `// components/NeoInput.tsx
export const NeoInput = ({ label, error, ...props }) => (
  <div className={\`flex flex-col gap-1 font-['${fontFamily}']\`}>
    {label && <label className="font-bold text-xs uppercase opacity-70">{label}</label>}
    <input 
      className={\`border-[${borderWidth}px] p-3 font-medium outline-none transition-all rounded-[${borderRadius}px]
        \${error ? 'border-red-500 bg-red-50' : \`border-black focus:border-[${colors.primary}] focus:shadow-[${shadowOffset}px_${shadowOffset}px_0px_${colors.primary}]\`}
      \`}
      {...props} 
    />
    {error && <span className="text-red-500 text-xs font-bold">Invalid input</span>}
  </div>
);`;

        case 'neo-checkbox':
            return `// components/NeoCheckbox.tsx
import { Check } from 'lucide-react';

export const NeoCheckbox = ({ label, checked, onChange }) => (
  <label className="flex items-center gap-3 cursor-pointer group font-['${fontFamily}']">
    <div className={\`w-6 h-6 border-[${borderWidth}px] border-black rounded-[${borderRadius}px] flex items-center justify-center transition-colors \${checked ? 'bg-[${colors.primary}]' : 'bg-white'}\`}>
      {checked && <Check className="text-white w-4 h-4" />}
    </div>
    <span className="font-bold group-hover:underline">{label}</span>
    <input type="checkbox" className="hidden" checked={checked} onChange={(e) => onChange(e.target.checked)} />
  </label>
);`;

        case 'neo-radio':
            return `// components/NeoRadio.tsx
export const NeoRadio = ({ label, checked, onChange }) => (
  <label className="flex items-center gap-3 cursor-pointer group font-['${fontFamily}']">
    <div className={\`w-6 h-6 border-[${borderWidth}px] border-black rounded-full flex items-center justify-center transition-colors \${checked ? 'bg-[${colors.primary}]' : 'bg-white'}\`}>
      {checked && <div className="w-3 h-3 bg-white rounded-full" />}
    </div>
    <span className="font-bold group-hover:underline">{label}</span>
    <input type="radio" className="hidden" checked={checked} onChange={onChange} />
  </label>
);`;

        case 'neo-switch':
            return `// components/NeoSwitch.tsx
export const NeoSwitch = ({ checked, onChange }) => (
  <button 
    onClick={() => onChange(!checked)}
    className={\`w-12 h-7 rounded-full border-[${borderWidth}px] border-black relative transition-colors \${checked ? 'bg-[${colors.primary}]' : 'bg-gray-200'}\`}
  >
    <div className={\`w-5 h-5 bg-white border-[${borderWidth}px] border-black rounded-full absolute top-0.5 transition-transform \${checked ? 'translate-x-5' : 'translate-x-0.5'}\`} />
  </button>
);`;

        default:
            return null;
    }
};
