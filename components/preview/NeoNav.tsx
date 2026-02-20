
import React from 'react';
import { TextureConfig, Tier } from '../../types';
import { getMuiNavSx, getComponentStyles } from './utils';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

interface NeoProps {
    config: TextureConfig;
    className?: string;
    style?: React.CSSProperties;
    children?: React.ReactNode;
    onClick?: () => void;
}

interface NeoNavProps extends NeoProps {
    id?: string;
    activeTier?: Tier;
    onTierChange?: (tier: Tier) => void;
}

export const NeoNav: React.FC<NeoNavProps> = ({ config, activeTier = 'basic', onTierChange, id }) => {
    // Merge Global Config with Instance Overrides if ID is provided
    const activeConfig = id && config.overrides?.[id]
        ? { ...config, ...config.overrides[id] }
        : config;

    const { navStyle, colors, borderRadius, designSystem } = activeConfig;
    const tiers: Tier[] = ['basic', 'intermediate', 'pro'];

    // --- ADAPTER PATTERN: MATERIAL UI (M3) ---
    if (activeConfig.techStack === 'mui') {
        const bg = (designSystem === 'neumorphism' || designSystem === 'bento') ? colors.background : colors.surface;
        const sx: any = getMuiNavSx(activeConfig, bg);

        return (
            <AppBar
                position={navStyle === 'floating' || navStyle === 'glass' ? 'absolute' : 'static'}
                sx={{ ...sx, left: sx.left || 0, right: sx.width ? 'auto' : 0 }}
                elevation={0} // M3 Default is flat for scrolled-to-top
                className="z-50"
            >
                <Toolbar sx={{ justifyContent: 'space-between' }}>
                    <Box sx={{ fontWeight: 800, letterSpacing: '-0.02em', fontSize: '1.25rem', display: 'flex', alignItems: 'baseline', color: activeConfig.colors.text }}>
                        <span>KnowYour</span>
                        <span style={{ fontFamily: '"Bungee", cursive', background: `linear-gradient(to right, ${activeConfig.colors.primary}, ${activeConfig.colors.secondary})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginLeft: '2px' }}>UI</span>
                    </Box>

                    {onTierChange && (
                        <Box sx={{ display: { xs: 'none', sm: 'flex' }, gap: 1 }}>
                            {tiers.map(tier => (
                                <Button
                                    key={tier}
                                    onClick={() => onTierChange(tier)}
                                    sx={{
                                        color: colors.text,
                                        opacity: activeTier === tier ? 1 : 0.6,
                                        fontWeight: activeTier === tier ? 700 : 500,
                                        borderRadius: '20px', // Chip style tabs
                                        textTransform: 'none'
                                    }}
                                    variant={activeTier === tier ? "soft" as any : "text"} // "soft" isn't real MUI, but "text" is safe default
                                >
                                    {tier.charAt(0).toUpperCase() + tier.slice(1)}
                                </Button>
                            ))}
                        </Box>
                    )}

                    <Button
                        variant="contained"
                        sx={{
                            backgroundColor: colors.primary,
                            color: colors.surface,
                            borderRadius: '100px', // M3 FAB/Pill style
                            textTransform: 'none',
                            boxShadow: 'none',
                            fontWeight: 600
                        }}
                    >
                        Sign In
                    </Button>
                </Toolbar>
            </AppBar>
        );
    }

    // --- DEFAULT (Tailwind/CSS) ---
    let navClasses = "absolute z-50 flex justify-between items-center transition-all duration-300 ";
    let navVisual = 'flat';

    if (navStyle === 'glass') navVisual = 'glass';
    else if (designSystem === 'neo-brutal' || designSystem === 'tactile') navVisual = 'brutal';
    else if (designSystem === 'neumorphism') navVisual = 'neu';
    else if (designSystem === 'claymorphism') navVisual = 'clay';
    else if (designSystem === 'pixel') navVisual = 'pixel';
    else if (designSystem === 'holographic') navVisual = 'holographic';
    else if (designSystem === 'bento') navVisual = 'bento';
    else if (designSystem === 'material-3') navVisual = 'material';
    else if (designSystem === 'tailwind') navVisual = 'tailwind';

    if (navStyle === 'minimal') {
        navVisual = 'ghost';
    }

    const bg = (designSystem === 'neumorphism' || designSystem === 'bento') ? colors.background : colors.surface;

    const systemStyles = getComponentStyles(activeConfig, navVisual, bg, false);

    if (navStyle === 'floating') {
        navClasses += "top-8 left-1/2 -translate-x-1/2 w-[90%] max-w-2xl px-8 py-4";
        systemStyles.borderRadius = '999px';
    } else if (navStyle === 'glass') {
        navClasses += "top-6 left-6 right-6 lg:left-12 lg:right-12 p-4";
    } else {
        navClasses += "top-0 left-0 right-0 p-4";
        systemStyles.borderRadius = '0px';
    }

    // Tailwind specific Nav override: Force bottom border only
    if (designSystem === 'tailwind' && navStyle !== 'floating') {
        systemStyles.border = 'none';
        systemStyles.borderBottom = '1px solid #e5e7eb';
        systemStyles.boxShadow = 'none';
        systemStyles.borderRadius = '0px';
    }

    if (navStyle === 'minimal') {
        systemStyles.border = 'none';
        systemStyles.boxShadow = 'none';
        systemStyles.backgroundColor = 'transparent';
    }

    let btnBg = colors.text;
    let btnText = colors.surface;

    if (designSystem === 'glassmorphism' || designSystem === 'glass-2' || designSystem === 'holographic') {
        btnText = colors.primary;
    } else if (designSystem === 'flat') {
        btnBg = colors.primary;
        btnText = '#FFFFFF';
    } else if (designSystem === 'material-3' || designSystem === 'tailwind') {
        btnBg = colors.primary;
        btnText = '#FFFFFF';
    }

    return (
        <nav className={navClasses} style={systemStyles}>
            <div className="flex items-baseline tracking-tighter select-none cursor-pointer hidden sm:block" style={{ color: activeConfig.colors.text }}>
                <span className="font-jost font-black text-xl">KnowYour</span>
                <span className="font-bungee text-xl bg-gradient-to-r from-neo-pink via-neo-purple to-neo-cyan bg-clip-text text-transparent">UI</span>
            </div>

            {onTierChange && (
                <div className="flex flex-1 justify-center gap-2 sm:gap-6 font-bold text-xs sm:text-sm">
                    {tiers.map(tier => (
                        <button
                            key={tier}
                            onClick={() => onTierChange(tier)}
                            className={`
                        px-3 py-1 rounded transition-all uppercase
                        ${activeTier === tier ? 'opacity-100 scale-105 underline decoration-2 decoration-neo-pink' : 'opacity-50 hover:opacity-80'}
                    `}
                            style={{ color: colors.text }}
                        >
                            {tier}
                        </button>
                    ))}
                </div>
            )}

            <div
                className="font-bold px-4 py-2 text-xs uppercase cursor-pointer transition-transform active:scale-95 whitespace-nowrap"
                style={{
                    backgroundColor: btnBg,
                    color: btnText,
                    borderRadius: activeConfig.buttonBorderRadius
                }}
            >
                Sign In
            </div>
        </nav>
    );
};
