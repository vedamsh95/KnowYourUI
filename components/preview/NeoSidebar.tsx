import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TextureConfig } from '../../types';
import { ChevronRight, ChevronLeft, Home, Settings, Users, BarChart } from 'lucide-react';
import { getComponentStyles, hexToRgba } from './utils';

interface SidebarItem {
    id: string;
    label: string;
    icon: React.ReactNode;
    active?: boolean;
}

interface NeoSidebarProps {
    config: TextureConfig;
    items?: SidebarItem[];
    collapsed?: boolean;
    onToggle?: () => void;
    className?: string;
    style?: React.CSSProperties;
}

export const NeoSidebar: React.FC<NeoSidebarProps> = ({
    config,
    items = [
        { id: '1', label: 'Dashboard', icon: <Home size={20} />, active: true },
        { id: '2', label: 'Analytics', icon: <BarChart size={20} /> },
        { id: '3', label: 'Team', icon: <Users size={20} /> },
        { id: '4', label: 'Settings', icon: <Settings size={20} /> },
    ],
    collapsed: controlledCollapsed,
    onToggle,
    className = '',
    style
}) => {
    const [internalCollapsed, setInternalCollapsed] = useState(false);
    const isCollapsed = controlledCollapsed ?? internalCollapsed;
    const handleToggle = onToggle || (() => setInternalCollapsed(!isCollapsed));

    // Use card styles but disable radius and some borders
    const systemStyles = getComponentStyles(config, config.cardStyle, config.colors.surface, false);

    // --- PHYSICS: 3D CURTAIN PUSH ---
    const physics = config.physics?.sidebar || { push: 0 };

    return (
        <motion.aside
            initial={false}
            animate={{
                width: isCollapsed ? 80 : 256,
                rotateY: physics.push > 0 && isCollapsed ? -15 : 0,
                x: physics.push > 0 && isCollapsed ? -10 : 0,
                // opacity: isCollapsed ? 0.9 : 1
            }}
            transition={{
                type: "spring",
                stiffness: 300,
                damping: 30
            }}
            className={`
                h-full flex flex-col
                ${className}
            `}
            style={{
                ...systemStyles,
                borderRadius: 0,
                borderTop: 'none',
                borderBottom: 'none',
                borderLeft: 'none',
                borderRight: `1px solid ${hexToRgba(config.colors.text, 10)}`,
                color: config.colors.text,
                fontFamily: config.fontFamily,
                transformStyle: 'preserve-3d', // Essential for 3D effect
                perspective: '1000px', // Apply perspective to self (or parent ideally, but self works for rotation)
                transformOrigin: 'left center', // Rotate like a door
                ...style
            }}
        >
            {/* Header/Toggle */}
            <div className={`p-6 flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
                {!isCollapsed && (
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="font-black tracking-tighter text-xl"
                    >
                        APP
                    </motion.span>
                )}
                <button
                    onClick={handleToggle}
                    className="p-1.5 rounded-md transition-colors opacity-60 hover:opacity-100"
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = hexToRgba(config.colors.text, 5)}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                    {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                </button>
            </div>

            {/* Nav Items */}
            <nav className="flex-1 px-4 space-y-2">
                {items.map((item) => {
                    const activeStyle = {
                        backgroundColor: item.active ? hexToRgba(config.colors.text, 5) : 'transparent',
                        fontWeight: item.active ? 'bold' : 'normal',
                        boxShadow: item.active ? config.shadowOffset > 0 ? '0 1px 2px rgba(0,0,0,0.05)' : 'none' : 'none'
                    };

                    return (
                        <button
                            key={item.id}
                            className={`
                                w-full flex items-center gap-3 p-3 rounded-lg transition-all
                                ${isCollapsed ? 'justify-center' : ''}
                                opacity-80 hover:opacity-100
                            `}
                            style={{
                                color: config.colors.text,
                                ...activeStyle,
                            }}
                        >
                            <div className="flex-shrink-0" style={{ color: item.active ? config.colors.primary : 'inherit' }}>
                                {item.icon}
                            </div>
                            {!isCollapsed && (
                                <motion.span
                                    initial={{ opacity: 0, width: 0 }}
                                    animate={{ opacity: 1, width: 'auto' }}
                                    exit={{ opacity: 0, width: 0 }}
                                    className="whitespace-nowrap overflow-hidden text-sm"
                                >
                                    {item.label}
                                </motion.span>
                            )}
                        </button>
                    );
                })}
            </nav>

            {/* Footer */}
            <div className="p-6" style={{ borderTop: `1px solid ${hexToRgba(config.colors.text, 10)}` }}>
                <div className={`flex items-center gap-3 ${isCollapsed ? 'justify-center' : ''}`}>
                    <div className="w-8 h-8 rounded-full opacity-20 flex-shrink-0" style={{ backgroundColor: config.colors.text }} />
                    {!isCollapsed && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex-1 min-w-0"
                        >
                            <div className="text-sm font-bold truncate">User Name</div>
                            <div className="text-xs opacity-50 truncate">user@example.com</div>
                        </motion.div>
                    )}
                </div>
            </div>
        </motion.aside>
    );
};
