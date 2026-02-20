
import React, { useState, useEffect, useRef } from 'react';
import { TextureConfig, Tier } from '../types';
import { NeoNav, NeoButton, NeoCard, NeoInput, getComponentStyles, hexToRgba } from './NeoComponents';
import { ComponentWrapper } from './ComponentWrapper';
import { HandoffData } from '../data/handoff';
import {
    Info, Activity, Sun, Moon, Maximize2, Minimize2,
    CloudRain, CloudSun, Clock, Users
} from 'lucide-react';

interface PreviewProps {
    config: TextureConfig;
    isInspectorMode: boolean;
    activeTier: Tier;
    onTierChange: (tier: Tier) => void;
    onNavigate: (id: string) => void;
}

// --- HANDOFF DATA ---

const MARQUEE_HANDOFF: HandoffData = {
    id: 'marquee',
    title: 'Marquee',
    theory: {
        summary: 'A continuous scrolling text banner.',
        philosophy: 'Kinetic typography.',
        physics: 'Linear infinite loop.',
        a11y: 'Reduced motion preference should pause animation.'
    },
    code: {
        install: '',
        usage: `<Marquee text="LIVE UPDATES // SYSTEM ONLINE //" />`,
        component: `export const Marquee = ({ text }) => {
  const content = Array(10).fill(text);
  return (
    <div className="overflow-hidden bg-[#FD4D94] py-3 border-y-2 border-black whitespace-nowrap">
        <div className="animate-marquee inline-block">
            {content.map((t, i) => (
                <span key={i} className="font-black uppercase tracking-widest text-lg mx-6 text-white">
                    {t}
                </span>
            ))}
        </div>
    </div>
  );
};`,
        props: []
    }
};

const SPARKLINE_HANDOFF: HandoffData = {
    id: 'sparkline',
    title: 'Sparkline',
    theory: {
        summary: 'Micro-chart for data density.',
        philosophy: 'Data at a glance.',
        physics: 'SVG stroke rendering.',
        a11y: 'Provide accessible label for data trends.'
    },
    code: {
        install: '',
        usage: `<Sparkline data={[20, 45, 30, 80, 50]} color="#44FFFF" />`,
        component: `export const Sparkline = ({ data, color = 'currentColor' }) => {
  const points = data.map((val, i) => 
    \`\${i * (100 / (data.length - 1))},\${100 - val}\`
  ).join(' ');

  return (
    <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
        <polyline 
            points={points} 
            fill="none" 
            stroke={color} 
            strokeWidth="3" 
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round" 
            strokeLinejoin="round" 
        />
    </svg>
  );
};`,
        props: []
    }
};

const SOLAR_CARD_HANDOFF: HandoffData = {
    id: 'solar-toggle',
    title: 'Solar Toggle',
    theory: {
        summary: 'Day/Night mode switch.',
        philosophy: 'Binary state visualization.',
        physics: 'Smooth transition animations.',
        a11y: 'Clearly indicate current state.'
    },
    code: {
        install: 'npm install lucide-react',
        usage: `<SolarToggle isDark={darkMode} onToggle={() => setDarkMode(!darkMode)} />`,
        component: `export const SolarToggle = ({ isDark, onToggle }) => (
  <div 
    onClick={onToggle}
    className="group relative h-48 rounded-xl overflow-hidden cursor-pointer border-2 border-black"
  >
    <div className={\`absolute inset-0 transition-colors duration-500 \${isDark ? 'bg-indigo-900' : 'bg-yellow-100'}\`} />
    <div className="relative z-10 h-full flex flex-col items-center justify-center gap-4">
        <div className={\`w-16 h-16 rounded-full border-4 flex items-center justify-center transition-all duration-500 \${isDark ? 'bg-white border-white translate-y-2' : 'bg-yellow-400 border-black'}\`}>
             <span className="text-2xl">{isDark ? '🌙' : '☀️'}</span>
        </div>
        <span className={\`font-black uppercase \${isDark ? 'text-white' : 'text-black'}\`}>
            {isDark ? 'Night Mode' : 'Day Mode'}
        </span>
    </div>
  </div>
);`,
        props: []
    }
};

const CHRONOS_HANDOFF: HandoffData = {
    id: 'chronos',
    title: 'Chronos Clock',
    theory: {
        summary: 'Digital clock display.',
        philosophy: 'Time as a core metric.',
        physics: 'Standard box model.',
        a11y: 'Update efficiently without layout shift.'
    },
    code: {
        install: '',
        usage: `<ChronosClock />`,
        component: `export const ChronosClock = () => {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="border-2 border-black bg-white p-6 rounded-xl">
        <div className="text-xs font-bold uppercase opacity-50 mb-2">Local Time</div>
        <div className="text-6xl font-black font-mono tracking-tighter">
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
    </div>
  );
};`,
        props: []
    }
};

const DRILLDOWN_HANDOFF: HandoffData = {
    id: 'drilldown',
    title: 'Drill-Down Stats',
    theory: {
        summary: 'Detailed statistics view.',
        philosophy: 'Information hierarchy.',
        physics: 'Grid layout.',
        a11y: 'Logical tab order.'
    },
    code: {
        install: '',
        usage: `<StatGrid stats={[{label: 'Active', value: 12, color: 'bg-green-500'}]} />`,
        component: `export const StatGrid = ({ stats }) => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
    {stats.map(stat => (
        <div key={stat.label} className="bg-white/10 p-4 rounded border border-white/20 backdrop-blur-sm">
            <div className="text-3xl font-black">{stat.value}</div>
            <div className="flex items-center gap-2 mt-1">
                <div className={\`w-2 h-2 rounded-full \${stat.color}\`} />
                <span className="text-xs font-bold uppercase opacity-80">{stat.label}</span>
            </div>
        </div>
    ))}
  </div>
);`,
        props: []
    }
};

export const PreviewIntermediate: React.FC<PreviewProps> = ({ config, isInspectorMode, activeTier, onTierChange, onNavigate }) => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    // --- STATES FOR DYNAMIC CARDS ---
    const [serverLoad, setServerLoad] = useState<number[]>([45, 50, 48, 52, 55, 50, 48, 60, 65, 58]);
    const [currentLoad, setCurrentLoad] = useState(58);
    const [isNightMode, setIsNightMode] = useState(false);
    const [isProjectExpanded, setIsProjectExpanded] = useState(false);
    const [time, setTime] = useState(new Date());
    const [weather, setWeather] = useState<'sun' | 'rain'>('sun');

    // --- EFFECTS ---
    const handleMouseMove = (e: React.MouseEvent) => {
        setMousePos({ x: e.clientX, y: e.clientY });
    };

    useEffect(() => {
        const interval = setInterval(() => {
            const newVal = Math.floor(Math.random() * (80 - 30 + 1) + 30);
            setCurrentLoad(newVal);
            setServerLoad(prev => {
                const newArr = [...prev, newVal];
                if (newArr.length > 20) newArr.shift();
                return newArr;
            });
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    // --- HELPERS ---
    const getTextureClass = () => {
        switch (config.textureType) {
            case 'noise': return 'bg-noise mix-blend-multiply opacity-40';
            case 'dots': return 'bg-dots opacity-30';
            case 'grid': return 'bg-grid opacity-30';
            case 'diagonal': return 'bg-diagonal opacity-60';
            default: return 'hidden';
        }
    };

    const generateSparkline = (data: number[]) => {
        const max = 100;
        const min = 0;
        const width = 100;
        const height = 40;
        const step = width / (data.length - 1);
        return data.map((val, i) => `${i * step},${height - ((val - min) / (max - min)) * height}`).join(' ');
    };

    const bgColor = isNightMode ? '#1D1D1D' : config.colors.background;
    const textColor = isNightMode ? '#FFFFFF' : config.colors.text;

    const tableContainerStyles = getComponentStyles(config, config.cardStyle, undefined, false);
    const isDarkSurface = ['glassmorphism', 'glass-2', 'holographic'].includes(config.designSystem) || isNightMode;

    const tableHeaderStyle: React.CSSProperties = {
        backgroundColor: isDarkSurface ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
        color: config.colors.text,
        backdropFilter: 'blur(10px)',
        borderBottom: `2px solid ${config.colors.text}`
    };

    const tableRowStyle = {
        borderBottom: `1px solid ${config.colors.text}33`
    };

    // --- RENDER MARQUEE BASED ON CONFIG ---
    const renderMarquee = () => {
        const { marqueeStyle, marqueeDirection, marqueeSpeed, colors, techStack, fontFamily } = config;
        const isMui = techStack === 'mui';

        const contentText = "SYSTEM STATUS // LIVE DATA // 100% CSS // REACTIVE // ";
        const content = Array(12).fill(contentText); // Reduced count for better performance

        const baseContainerStyle: React.CSSProperties = {
            backgroundColor: colors.primary,
            color: '#FFF',
            borderColor: colors.text,
            fontFamily: fontFamily,
            // MUI Optimization: Add shadow if MUI and not flat
            boxShadow: isMui && config.shadowOffset > 0 ? `0px 4px 10px ${hexToRgba(colors.shadow, 20)}` : 'none',
        };

        if (isMui) {
            // Subtle M3 adjustments
            baseContainerStyle.borderTop = 'none';
            baseContainerStyle.borderBottom = 'none';
        }

        switch (marqueeStyle) {
            case 'vertical':
                // Vertical Sidebar Ticker
                return (
                    <div
                        className="absolute top-0 left-0 h-full w-14 z-30 flex flex-col overflow-hidden pointer-events-none border-r-2"
                        style={baseContainerStyle}
                    >
                        {/* Two instances for infinite loop */}
                        <div
                            className="animate-marquee-vertical py-4 flex flex-col items-center gap-16 whitespace-nowrap min-h-full"
                            style={{
                                '--marquee-speed': `${marqueeSpeed}s`,
                                animationDirection: marqueeDirection
                            } as React.CSSProperties}
                        >
                            {content.map((t, i) => (
                                <span key={`v1-${i}`} className="writing-vertical-lr rotate-180 font-black tracking-widest text-[10px] opacity-80">{t}</span>
                            ))}
                        </div>
                        <div
                            className="animate-marquee-vertical py-4 flex flex-col items-center gap-16 whitespace-nowrap min-h-full"
                            style={{
                                '--marquee-speed': `${marqueeSpeed}s`,
                                animationDirection: marqueeDirection
                            } as React.CSSProperties}
                        >
                            {content.map((t, i) => (
                                <span key={`v2-${i}`} className="writing-vertical-lr rotate-180 font-black tracking-widest text-[10px] opacity-80">{t}</span>
                            ))}
                        </div>
                    </div>
                );

            case 'parallax':
                return (
                    <div className="absolute top-24 left-0 w-full z-20 pointer-events-none flex flex-col" style={{ ...baseContainerStyle, backgroundColor: 'transparent', boxShadow: 'none' }}>
                        {/* Layer 1 */}
                        <div className="overflow-hidden py-2" style={{ backgroundColor: colors.primary, borderTop: isMui ? 'none' : `2px solid ${colors.text}` }}>
                            <div className="animate-marquee whitespace-nowrap font-black uppercase tracking-widest text-sm flex gap-8"
                                style={{ '--marquee-speed': `${marqueeSpeed}s`, animationDirection: marqueeDirection } as React.CSSProperties}>
                                {content.map((t, i) => <span key={i}>{t}</span>)}
                            </div>
                        </div>
                        {/* Layer 2 - Inverse & Faster */}
                        <div className="overflow-hidden py-1" style={{ backgroundColor: colors.secondary, color: colors.text, borderBottom: isMui ? 'none' : `2px solid ${colors.text}` }}>
                            <div className="animate-marquee whitespace-nowrap font-black uppercase tracking-widest text-xs flex gap-8"
                                style={{ '--marquee-speed': `${marqueeSpeed * 0.6}s`, animationDirection: marqueeDirection === 'normal' ? 'reverse' : 'normal' } as React.CSSProperties}>
                                {content.map((t, i) => <span key={i}>{t}</span>)}
                            </div>
                        </div>
                    </div>
                );

            case 'wavy':
                // SVG Path Marquee
                return (
                    <div className="absolute top-24 left-0 w-full h-16 z-20 pointer-events-none overflow-hidden" style={{ ...baseContainerStyle, backgroundColor: 'transparent', boxShadow: 'none' }}>
                        {/* Solid Strip Background */}
                        <div className="absolute inset-0 top-2 bottom-2" style={{ backgroundColor: colors.primary, opacity: 0.8 }} />

                        <svg className="absolute w-full h-full" viewBox="0 0 1000 60" preserveAspectRatio="none">
                            <defs>
                                <path id="wavePath" d="M0,30 Q250,5 500,30 T1000,30" />
                            </defs>
                            <text className="font-black uppercase tracking-widest text-lg" fill="#FFF" dy="5">
                                <textPath href="#wavePath" startOffset="0%">
                                    {contentText.repeat(10)}
                                    <animate attributeName="startOffset" from="0%" to="-100%" dur={`${marqueeSpeed}s`} repeatCount="indefinite" />
                                </textPath>
                            </text>
                        </svg>
                    </div>
                );

            case 'classic':
            default:
                return (
                    <div className="absolute top-24 left-0 w-full z-20 pointer-events-none">
                        <div className="overflow-hidden py-3 border-y-2" style={{
                            ...baseContainerStyle,
                            borderTop: isMui ? 'none' : `2px solid ${colors.text}`,
                            borderBottom: isMui ? 'none' : `2px solid ${colors.text}`
                        }}>
                            <div className="animate-marquee whitespace-nowrap font-black uppercase tracking-widest text-lg flex gap-12"
                                style={{ '--marquee-speed': `${marqueeSpeed}s`, animationDirection: marqueeDirection } as React.CSSProperties}>
                                {content.map((t, i) => <span key={i}>{t}</span>)}
                            </div>
                        </div>
                    </div>
                );
        }
    };

    return (
        <div
            className="relative w-full h-full overflow-hidden transition-colors duration-700 ease-in-out cursor-none"
            onMouseMove={handleMouseMove}
            style={{
                backgroundColor: bgColor,
                color: textColor,
                fontFamily: config.fontFamily,
                '--anim-speed': config.animationSpeed
            } as React.CSSProperties}
        >
            {/* Custom Cursor */}
            <div
                className="fixed w-8 h-8 rounded-full pointer-events-none z-[100] mix-blend-difference bg-white hidden lg:block"
                style={{
                    left: mousePos.x,
                    top: mousePos.y,
                    transform: 'translate(-50%, -50%)',
                    transition: 'transform 0.1s ease-out'
                }}
            />

            <div className={`absolute inset-0 pointer-events-none z-0 ${getTextureClass()}`} />

            {/* Nav */}
            <ComponentWrapper id="nav-int" isEnabled={isInspectorMode} config={config} label="Nav Bar" type="box" handoff={MARQUEE_HANDOFF}>
                <NeoNav id="nav-int" config={config} activeTier={activeTier} onTierChange={onTierChange} />
            </ComponentWrapper>

            {/* Dynamic Marquee Render */}
            {renderMarquee()}

            {/* Main Content */}
            <div className="w-full h-full overflow-y-auto overflow-x-hidden relative z-10 pt-48 px-6 lg:px-12 pb-24 cursor-auto">
                <div className="max-w-7xl mx-auto space-y-12">

                    <div className="text-center space-y-4">
                        <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9]">
                            <span className="inline-block">Reactive</span><br />
                            <span className="text-transparent bg-clip-text" style={{ backgroundImage: `linear-gradient(to right, ${config.colors.primary}, ${config.colors.secondary})` }}>Grid 2.0</span>
                        </h1>
                    </div>

                    {/* --- DYNAMIC BENTO GRID --- */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 min-h-[600px] auto-rows-[minmax(200px,auto)]">

                        {/* CARD A: PULSE -> CHARTS */}
                        <div className="md:col-span-1 md:row-span-1 cursor-pointer hover:scale-[1.02] transition-transform" onClick={() => onNavigate('charts')}>
                            <ComponentWrapper id="card-sparkline" isEnabled={isInspectorMode} config={config} label="Card A: Pulse" type="box" handoff={SPARKLINE_HANDOFF} className="h-full">
                                <NeoCard id="card-sparkline" config={config} variant="surface" className="h-full flex flex-col justify-between">
                                    <div className="flex justify-between items-start">
                                        <div className="flex items-center gap-2">
                                            <Activity className="w-5 h-5 text-gray-400" />
                                            <span className="text-xs font-bold uppercase tracking-wider opacity-60">Server Load</span>
                                        </div>
                                        <div className={`w-3 h-3 rounded-full ${currentLoad > 80 ? 'bg-red-500 animate-ping' : 'bg-green-500'} shadow-[0_0_10px_currentColor]`} />
                                    </div>
                                    <div>
                                        <div className="text-4xl font-black font-mono mb-2">{currentLoad}%</div>
                                        <div className="h-12 w-full">
                                            <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible">
                                                <polyline
                                                    points={generateSparkline(serverLoad)}
                                                    fill="none"
                                                    stroke={config.colors.primary}
                                                    strokeWidth="3"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    className="transition-all duration-300 ease-linear"
                                                />
                                            </svg>
                                        </div>
                                    </div>
                                </NeoCard>
                            </ComponentWrapper>
                        </div>

                        {/* CARD B: SOLAR -> TOGGLES */}
                        <div className="md:col-span-1 md:row-span-1 cursor-pointer hover:scale-[1.02] transition-transform" onClick={() => onNavigate('toggles')}>
                            <ComponentWrapper id="card-solar" isEnabled={isInspectorMode} config={config} label="Card B: Solar" type="box" handoff={SOLAR_CARD_HANDOFF} className="h-full">
                                <NeoCard id="card-solar" config={config} variant="secondary" className="h-full relative overflow-hidden group">
                                    <div className={`absolute inset-0 transition-opacity duration-700 ${isNightMode ? 'bg-indigo-950 opacity-100' : 'bg-yellow-100 opacity-0'}`} />
                                    <div className="relative z-10 h-full flex flex-col items-center justify-center gap-4">
                                        <div className={`relative w-20 h-20 rounded-full transition-all duration-700 flex items-center justify-center border-4 ${isNightMode ? 'bg-white border-white' : 'bg-yellow-400 border-black'}`}>
                                            {isNightMode ? <Moon className="w-10 h-10 text-indigo-900" /> : <Sun className="w-10 h-10 text-black" />}
                                        </div>
                                        <div className={`font-black uppercase tracking-widest ${isNightMode ? 'text-white' : 'text-black'}`}>
                                            {isNightMode ? 'Night Mode' : 'Day Mode'}
                                        </div>
                                    </div>
                                </NeoCard>
                            </ComponentWrapper>
                        </div>

                        {/* CARD D: CHRONOS -> STATS CARDS */}
                        <div className="md:col-span-2 md:row-span-1 cursor-pointer hover:scale-[1.02] transition-transform" onClick={() => onNavigate('stats-cards')}>
                            <ComponentWrapper id="card-chronos" isEnabled={isInspectorMode} config={config} label="Card D: Chronos" type="box" handoff={CHRONOS_HANDOFF} className="h-full">
                                <NeoCard id="card-chronos" config={config} variant="surface" className="h-full relative overflow-hidden">
                                    <div className="relative z-10 flex justify-between items-center h-full px-4">
                                        <div>
                                            <div className="text-xs font-bold uppercase tracking-wider opacity-60 mb-2 flex items-center gap-2">
                                                <Clock className="w-4 h-4" /> Local Time
                                            </div>
                                            <div className="text-5xl md:text-6xl font-black font-mono tracking-tighter">
                                                {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <button className="p-3 rounded-xl border-2 transition-all bg-yellow-400 border-black">
                                                <CloudSun className="w-6 h-6" />
                                            </button>
                                        </div>
                                    </div>
                                </NeoCard>
                            </ComponentWrapper>
                        </div>

                        {/* CARD C: DRILL-DOWN -> DATA TABLES */}
                        <div className={`md:col-span-4 row-span-1 cursor-pointer hover:scale-[1.01] transition-transform`} onClick={() => onNavigate('data-tables')}>
                            <ComponentWrapper id="card-drilldown" isEnabled={isInspectorMode} config={config} label="Card C: Drill-Down" type="box" handoff={DRILLDOWN_HANDOFF} className="h-full">
                                <NeoCard id="card-drilldown" config={config} variant="primary" className="h-full flex flex-col relative min-h-[250px]">
                                    <div className="flex justify-between items-center mb-6">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-white/20 rounded-lg"><Users className="w-6 h-6" /></div>
                                            <div>
                                                <h3 className="text-xl font-black uppercase">Team Projects</h3>
                                                <p className="text-xs opacity-80 font-bold">Active Sprints: 4</p>
                                            </div>
                                        </div>
                                        <Maximize2 className="w-6 h-6" />
                                    </div>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-in fade-in duration-300">
                                        {[
                                            { label: 'Pending', count: 12, color: 'bg-yellow-300', text: 'text-yellow-900' },
                                            { label: 'In Progress', count: 5, color: 'bg-blue-300', text: 'text-blue-900' },
                                            { label: 'Review', count: 3, color: 'bg-purple-300', text: 'text-purple-900' },
                                            { label: 'Done', count: 24, color: 'bg-green-300', text: 'text-green-900' }
                                        ].map((stat) => (
                                            <div key={stat.label} className="bg-white/10 p-4 rounded border border-white/20 backdrop-blur-sm">
                                                <div className="text-3xl font-black">{stat.count}</div>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <div className={`w-2 h-2 rounded-full ${stat.color}`} />
                                                    <span className="text-xs font-bold uppercase opacity-80">{stat.label}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </NeoCard>
                            </ComponentWrapper>
                        </div>

                    </div>

                </div>
            </div>

        </div>
    );
};
