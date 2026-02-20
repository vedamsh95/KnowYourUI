import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { Menu, X, Rocket, Bell, Search, User } from 'lucide-react';
import { NeoButton } from './NeoButton';
import { getComponentStyles, hexToRgba } from './utils';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

interface NeoNavbarProps {
    config: TextureConfig;
    variant?: 'static' | 'fixed' | 'sticky';
    logo?: React.ReactNode;
    menuItems?: { label: string; href: string }[];
    actions?: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
}

export const NeoNavbar: React.FC<NeoNavbarProps> = ({
    config,
    variant = 'sticky',
    logo,
    menuItems = [],
    actions,
    className = '',
    style
}) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const physics = config.physics?.navbar || { refraction: 0 };

    // Scroll Physics for Refraction
    const { scrollY } = useScroll();
    const isFloating = variant === 'fixed' || variant === 'sticky';

    const blurAmount = useTransform(scrollY, [0, 100], [0, physics.refraction > 0 ? (config.glassBlur || 10) : 0]);
    const bgOpacity = useTransform(scrollY, [0, 100], [0, 0.8]);

    // Spring physics for smooth refraction change
    const smoothBlur = useSpring(blurAmount, { stiffness: 100, damping: 20 });
    const smoothOpacity = useSpring(bgOpacity, { stiffness: 100, damping: 20 });

    const positionClass = {
        static: 'relative',
        fixed: 'fixed top-0 left-0 right-0 z-50',
        sticky: 'sticky top-0 z-50'
    }[variant];

    const systemStyles = getComponentStyles(config, config.cardStyle, config.colors.surface, false);

    const navbarStyle = {
        // We use motion values for background/blur if dynamic
        borderRadius: 0,
        borderBottom: `1px solid ${hexToRgba(config.colors.text, 10)}`,
        color: config.colors.text,
        fontFamily: config.fontFamily,
        ...style
    };

    return (
        <>
            <motion.nav
                className={`w-full px-6 py-4 transition-all duration-300 ${positionClass} ${className}`}
                style={{
                    ...navbarStyle,
                    backgroundColor: isFloating && physics.refraction > 0
                        ? undefined // handled by motion style below
                        : 'rgba(0, 0, 0, 0.05)',
                    backdropFilter: isFloating && physics.refraction > 0
                        ? undefined // handled by motion style
                        : 'blur(8px)',
                    // Dynamic Physics Styles
                    ...(isFloating && physics.refraction > 0 ? {
                        backdropFilter: useTransform(smoothBlur, v => `blur(${v}px)`),
                        backgroundColor: useTransform(smoothOpacity, v => `rgba(255, 255, 255, ${v * 0.1})`) // Subtle white tint on scroll
                    } : {})
                }}
            >
                <div className="max-w-7xl mx-auto flex items-center justify-between">

                    {/* Logo Area */}
                    <div className="flex items-center gap-2 font-black text-xl tracking-tighter uppercase">
                        {logo || (
                            <>
                                <div
                                    className="p-1.5 rounded-lg text-white"
                                    style={{ backgroundColor: config.colors.primary }}
                                >
                                    <Rocket size={20} fill="currentColor" />
                                </div>
                                <span>BRAND</span>
                            </>
                        )}
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8 font-medium text-sm">
                        {menuItems.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                className="opacity-60 hover:opacity-100 transition-opacity"
                                style={{ color: config.colors.text }}
                                onClick={(e) => e.preventDefault()}
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>

                    {/* Actions Area */}
                    <div className="hidden md:flex items-center gap-4">
                        {actions || (
                            <>
                                <button className="opacity-60 hover:opacity-100 transition-opacity p-2 rounded-full hover:bg-black/5" style={{ color: config.colors.text }}>
                                    <Search size={18} />
                                </button>
                                <button className="opacity-60 hover:opacity-100 transition-opacity p-2 rounded-full hover:bg-black/5" style={{ color: config.colors.text }}>
                                    <Bell size={18} />
                                </button>
                                <button className="opacity-60 hover:opacity-100 transition-opacity p-2 rounded-full hover:bg-black/5" style={{ color: config.colors.text }}>
                                    <User size={18} />
                                </button>
                            </>
                        )}
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden opacity-80"
                        style={{ color: config.colors.text }}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
                    onClick={() => setIsMobileMenuOpen(false)}
                >
                    <div
                        className="absolute top-[73px] left-0 w-full p-6 flex flex-col gap-4 shadow-xl"
                        style={{
                            ...systemStyles,
                            borderRadius: 0,
                            borderTop: 'none',
                            color: config.colors.text
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {menuItems.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                className="py-3 px-4 rounded-lg font-bold opacity-80 hover:opacity-100 transition-all"
                                style={{ transition: 'all 0.2s ease' }}
                                onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); }}
                                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = hexToRgba(config.colors.text, 5)}
                                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                            >
                                {item.label}
                            </a>
                        ))}
                        <div className="h-px w-full my-2" style={{ backgroundColor: hexToRgba(config.colors.text, 10) }} />
                        <div className="flex gap-4 justify-center">
                            <NeoButton config={config} className="w-full">Sign In</NeoButton>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};
