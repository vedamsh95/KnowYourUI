import { useState, useRef, useEffect } from 'react';
import { useDesignHistory } from '../hooks/useDesignHistory';
import { Controls } from './Controls';
import {
    Cpu, Server, Wifi, Radar, Globe, MousePointer2, Zap, Send,
    Lock, Terminal, Activity, Box, Layers, Layout,
    RotateCcw, Download
} from 'lucide-react';
import { TextureConfig, PreviewProps, HandoffData } from '../types';
import { getComponentStyles, hexToRgba } from './preview/utils';

// --- Local Components for Demo ---

const ComponentWrapper: React.FC<{
    title?: string;
    description?: string;
    handoff: HandoffData;
    config: TextureConfig;
    children: React.ReactNode;
    id?: string;
    isEnabled?: boolean;
    label?: string;
    type?: string;
    className?: string;
}> = ({ title, description, handoff, config, children, id, isEnabled, label, className }) => {
    if (isEnabled === false) return null;
    return (
        <div className={`space-y-4 ${className || ''}`} id={id}>
            <div className="flex justify-between items-end border-b border-black/10 pb-2">
                <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider">{label || title}</h3>
                    {description && <p className="text-xs opacity-60 max-w-md">{description}</p>}
                </div>
                <div className="text-[10px] font-mono opacity-40">{handoff.id}</div>
            </div>
            <div className="p-8 bg-gray-50/50 rounded-xl border border-black/5 flex items-center justify-center min-h-[200px]">
                {children}
            </div>
        </div>
    );
};

const NeoNav: React.FC<any> = ({ activeTier, onTierChange, ...props }) => (
    <nav className="border-b-4 border-black bg-white p-4 flex justify-between items-center sticky top-0 z-10 w-full" {...props}>
        <div className="font-black text-xl tracking-tighter uppercase mr-4 md:mr-8">NEO-LAB</div>

        {/* Tier Selector */}
        {onTierChange && (
            <div className="hidden md:flex bg-black/5 p-1 rounded-lg gap-1 border border-black/10">
                {['basic', 'intermediate', 'pro'].map(tier => (
                    <button
                        key={tier}
                        onClick={() => onTierChange(tier)}
                        className={`
                            px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-md transition-all
                            ${activeTier === tier ? 'bg-black text-white shadow-md' : 'text-black opacity-50 hover:opacity-100 hover:bg-white'}
                        `}
                    >
                        {tier}
                    </button>
                ))}
            </div>
        )}

        <div className="flex gap-4 font-bold text-sm hidden sm:flex ml-auto mr-4">
            <button className="hover:underline decoration-4 decoration-[#FD4D94]">Home</button>
            <button className="opacity-50 hover:opacity-100">About</button>
        </div>
        <button className="bg-black text-white px-4 py-2 font-bold uppercase text-xs hover:bg-[#FD4D94] transition-colors rounded-none">
            Sign In
        </button>
    </nav>
);

interface NeoButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary';
    config?: TextureConfig; // Optional for compatibility
    label?: string;
    icon?: React.ElementType;
}

const NeoButton: React.FC<NeoButtonProps> = ({ children, variant = 'primary', className, label, icon: Icon, ...props }) => {
    const baseStyles = "px-6 py-3 font-bold uppercase text-sm transition-all active:scale-95 flex items-center justify-center gap-2";
    const variants = {
        primary: "bg-black text-white hover:bg-[#FD4D94] hover:shadow-[4px_4px_0px_rgba(0,0,0,1)]",
        secondary: "bg-white text-black border-2 border-black hover:bg-gray-100 hover:shadow-[4px_4px_0px_rgba(0,0,0,1)]"
    };

    return (
        <button className={`${baseStyles} ${variants[variant]} ${className || ''}`} {...props}>
            {Icon && <Icon className="w-4 h-4" />}
            {label || children}
        </button>
    );
};

const NeoCard: React.FC<{
    children: React.ReactNode;
    config?: TextureConfig;
    variant?: 'default' | 'surface' | 'secondary';
    id?: string;
    className?: string;
    onClick?: () => void;
}> = ({ children, className, onClick, ...props }) => (
    <div
        className={`bg-white border-2 border-black p-6 shadow-[8px_8px_0px_rgba(0,0,0,0.1)] hover:shadow-[12px_12px_0px_rgba(0,0,0,0.15)] transition-all ${className || ''}`}
        onClick={onClick}
    >
        {children}
    </div>
);



const Shield: React.FC<{ className?: string }> = ({ className }) => <div className={className}>🛡️</div>; // Placeholder
const Command: React.FC<{ className?: string }> = ({ className }) => <div className={className}>⌘</div>; // Placeholder


// ... inside PreviewPro component


const NAV_HANDOFF: HandoffData = {
    id: 'neo-nav',
    title: 'Navigation Bar',
    theory: {
        summary: 'Top-level navigation.',
        philosophy: 'Structural anchor.',
        physics: 'Sticky position.',
        a11y: 'Semantic nav tag.'
    },
    code: {
        install: 'npm install lucide-react',
        usage: `<NeoNav />`,
        component: `// components/NeoNav.tsx
export const NeoNav = () => (
            <nav className="border-b-4 border-black bg-white p-4 flex justify-between items-center sticky top-0 z-50">
                <div className="font-black text-xl tracking-tighter uppercase">NEO-LAB</div>
                <div className="flex gap-4 font-bold text-sm hidden sm:flex">
                    <button className="hover:underline decoration-4 decoration-[#FD4D94]">Home</button>
                    <button className="opacity-50 hover:opacity-100">About</button>
                </div>
                <button className="bg-black text-white px-4 py-2 font-bold uppercase text-xs hover:bg-[#FD4D94] transition-colors rounded-none">
                    Sign In
                </button>
            </nav>
            )`,
        muiComponent: `// components/MuiNav.tsx
            import {AppBar, Toolbar, Button, Typography, Box} from '@mui/material';

export const NeoNav = () => (
            <AppBar position="sticky" elevation={0} sx={{ borderBottom: '1px solid #000', bgcolor: 'background.paper', color: 'text.primary' }}>
                <Toolbar>
                    <Typography variant="h6" sx={{ fontWeight: 900, flexGrow: 1, letterSpacing: '-0.05em' }}>
                        NEO-LAB
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2 }}>
                        <Button color="inherit" sx={{ fontWeight: 700 }}>Home</Button>
                        <Button variant="contained" disableElevation sx={{ borderRadius: 0, fontWeight: 'bold', bgcolor: 'black' }}>
                            Sign In
                        </Button>
                    </Box>
                </Toolbar>
            </AppBar>
            )`,
        props: []
    }
};

const USER_PERSONA_HANDOFF: HandoffData = {
    id: 'user-profile',
    title: 'User Persona',
    theory: {
        summary: 'User profile display.',
        philosophy: 'Identity verification.',
        physics: 'Static card.',
        a11y: 'Alt text for avatars.'
    },
    code: {
        install: '',
        usage: `<UserProfile name="Admin User" role="Level 5 Access" avatarUrl="..." />`,
        component: `export const UserProfile = ({name, role, avatarUrl}) => (
            <div className="flex flex-col items-center text-center p-6 border-2 border-black bg-white shadow-[8px_8px_0px_rgba(0,0,0,0.1)]">
                <div className="relative mb-4">
                    <img src={avatarUrl} alt={name} className="w-20 h-20 rounded-full border-4 border-[#FD4D94] object-cover" />
                    <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
                </div>
                <h3 className="font-bold text-lg leading-tight">{name}</h3>
                <p className="text-xs opacity-60 font-mono uppercase mt-1">{role}</p>
            </div>
            );`,
        props: []
    }
};

const HARDWARE_MONITOR_HANDOFF: HandoffData = {
    id: 'hw-monitor',
    title: 'Hardware Monitor',
    theory: {
        summary: 'System resource usage.',
        philosophy: 'Transparency and metrics.',
        physics: 'Animated bars.',
        a11y: 'Live regions for screen readers.'
    },
    code: {
        install: 'npm install lucide-react',
        usage: `<HardwareStats cpu={45} ram={72} />`,
        component: `export const HardwareStats = ({cpu, ram}) => (
            <div className="p-6 bg-white border-2 border-black space-y-6">
                <div className="flex justify-between items-center text-xs font-bold uppercase opacity-50">
                    <span>Live Hardware</span>
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                </div>
                <div className="space-y-4">
                    <ProgressBar label="CPU LOAD" value={cpu} color="bg-green-500" />
                    <ProgressBar label="RAM USAGE" value={ram} color="bg-yellow-500" />
                </div>
            </div>
            );

            const ProgressBar = ({label, value, color}) => (
            <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                    <span>{label}</span>
                    <span className="font-mono">{value}%</span>
                </div>
                <div className="h-2 w-full bg-black/10 rounded-full overflow-hidden">
                    <div className={\`h-full transition-all duration-500 \${color}\`} style={{ width: \`\${value}%\` }} />
                </div>
            </div>
            );`,
        props: []
    }
};

const RADAR_HANDOFF: HandoffData = {
    id: 'radar',
    title: 'Radar Chart',
    theory: {
        summary: 'Scanning visualization.',
        philosophy: 'Situational awareness.',
        physics: 'Rotational animation.',
        a11y: 'Reduce motion optional.'
    },
    code: {
        install: '',
        usage: `<RadarChart />`,
        component: `export const RadarChart = () => (
            <div className="relative w-64 h-64 rounded-full border border-current opacity-40 flex items-center justify-center">
                {/* Sweeping Radar Hand */}
                <div className="absolute inset-0 rounded-full animate-spin opacity-30 border-t-2 border-r-2 border-current origin-center" style={{ animationDuration: '3s' }} />

                {/* Concentric Circles */}
                <div className="absolute inset-4 rounded-full border border-dashed border-current opacity-20" />
                <div className="absolute inset-12 rounded-full border border-current opacity-20" />

                {/* Blip */}
                <div className="absolute top-1/4 left-1/4 w-3 h-3 rounded-full bg-red-500 animate-ping" />
                <div className="absolute top-1/4 left-1/4 w-3 h-3 rounded-full bg-red-500" />
            </div>
            );`,
        props: []
    }
};

const TERMINAL_HANDOFF: HandoffData = {
    id: 'terminal',
    title: 'System Terminal',
    theory: {
        summary: 'Log output stream.',
        philosophy: 'Raw system feedback.',
        physics: 'Auto-scroll.',
        a11y: 'Aria-live region for logs.'
    },
    code: {
        install: '',
        usage: `<TerminalLog logs={["System ready...", "Connected to host"]} />`,
        component: `export const TerminalLog = ({logs}) => (
            <div className="flex flex-col bg-[#1D1D1D] text-green-400 font-mono text-xs p-4 rounded-b border-2 border-t-0 border-black h-48 overflow-y-auto">
                {logs.map((log, i) => (
                    <div key={i} className="opacity-80 mb-1">{log}</div>
                ))}
                <div className="animate-pulse flex gap-1 mt-auto">
                    <span className="text-[#FD4D94]">root@neo-lab:~$</span>
                    <span className="w-2 h-4 bg-green-400 block" />
                </div>
            </div>
            );`,
        props: []
    }
};

const SQUISHY_BUTTON_HANDOFF: HandoffData = {
    id: 'squishy-btn',
    title: 'Squishy Button',
    theory: {
        summary: 'Elastic button interaction.',
        philosophy: 'Playful distortion.',
        physics: 'Spring scale and rotate.',
        a11y: 'Maintain touch target size.'
    },
    code: {
        install: '',
        usage: `<SquishyButton label="Deploy" icon={Zap} />`,
        component: `export const SquishyButton = ({label, icon: Icon, onClick }) => (
            <button
                onClick={onClick}
                className="group relative w-full py-4 bg-[#FD4D94] border-2 border-black font-bold uppercase 
                   hover:bg-white transition-all duration-300 ease-[cubic-bezier(0.25,2.5,0.5,0.5)] 
                   active:scale-[0.9] active:rotate-[-2deg] flex flex-col items-center justify-center gap-2 
                   shadow-[4px_4px_0px_#1D1D1D] active:shadow-none translate-x-0 translate-y-0 active:translate-x-[4px] active:translate-y-[4px]"
            >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-none" />
                {Icon && <Icon className="w-6 h-6 transition-transform group-hover:scale-110 group-active:scale-90" />}
                <span className="text-xs relative z-10">{label}</span>
            </button>
            );`,
        props: []
    }
};

const CHAT_HANDOFF: HandoffData = {
    id: 'chat',
    title: 'Chat Widget',
    theory: {
        summary: 'Communication interface.',
        philosophy: 'Social connection.',
        physics: 'Standard container.',
        a11y: 'Keyboard navigable inputs.'
    },
    code: {
        install: '',
        usage: `<ChatWidget />`,
        component: `export const ChatWidget = () => (
            <div className="border-2 border-black bg-white flex flex-col h-full">
                <div className="p-4 border-b border-black/10 flex justify-between items-center bg-black/5">
                    <h3 className="font-black uppercase text-sm">Team Chat</h3>
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                </div>
                <div className="flex-1 p-4 space-y-4 bg-gray-50">
                    <div className="bg-white p-3 rounded-tl-xl rounded-tr-xl rounded-br-xl shadow-sm text-xs max-w-[85%]">
                        System operational.
                    </div>
                    <div className="bg-[#1D1D1D] text-white p-3 rounded-tl-xl rounded-tr-xl rounded-bl-xl shadow-sm text-xs max-w-[85%] ml-auto">
                        Acknowledged.
                    </div>
                </div>
                <div className="p-2 border-t border-black/10 flex gap-2 bg-white">
                    <input className="flex-1 bg-black/5 p-2 rounded text-xs outline-none" placeholder="Type..." />
                    <button className="p-2 bg-black text-white rounded"><Send size={14} /></button>
                </div>
            </div>
            );`,
        props: []
    }
};

const TILT_CARD_HANDOFF: HandoffData = {
    id: 'tilt-card',
    title: 'Holographic Card',
    theory: {
        summary: '3D perspective card.',
        philosophy: 'Depth and dimensionality.',
        physics: 'Mouse-aware rotation.',
        a11y: 'Avoid excessive rotation.'
    },
    code: {
        install: '',
        usage: `<TiltCard><h3>Hologram</h3></TiltCard>`,
        component: `export const TiltCard = ({children}) => {
    const [rotate, setRotate] = useState({x: 0, y: 0 });

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Calculate Rotation (Max 15deg)
            const rotateX = ((y - centerY) / centerY) * -15;
            const rotateY = ((x - centerX) / centerX) * 15;
            setRotate({x: rotateX, y: rotateY });
    };

            return (
            <div
                onMouseMove={handleMouseMove}
                onMouseLeave={() => setRotate({ x: 0, y: 0 })}
                className="transition-transform duration-100 ease-linear border-2 border-black bg-black text-white p-6"
                style={{
                    transform: \`perspective(1000px) rotateX(\${rotate.x}deg) rotateY(\${rotate.y}deg)\`,
            boxShadow: \`\${-rotate.y}px \${rotate.x}px 20px rgba(0,0,0,0.5)\`
            }}
        >
            {children}
        </div>
    );
}; `,
        props: []
    }
};


// --- PHYSICS COMPONENTS ---

// 1. Squishy Button with elastic recoil
const SquishyButton: React.FC<any> = ({ config, label, icon: Icon, onClick, id }) => {
    // Merge Global Config with Instance Overrides if ID is provided
    const activeConfig = id && config.overrides?.[id]
        ? { ...config, ...config.overrides[id] }
        : config;

    return (
        <button
            onClick={onClick}
            className="group relative w-full h-full py-4 border-2 font-bold uppercase 
                   hover:bg-white transition-all duration-300 ease-[cubic-bezier(0.25,2.5,0.5,0.5)] 
                   active:scale-[0.9] active:rotate-[-2deg] flex flex-col items-center justify-center gap-2 
                   active:shadow-none translate-x-0 translate-y-0 active:translate-x-[4px] active:translate-y-[4px]"
            style={{
                backgroundColor: activeConfig.colors.primary,
                borderColor: activeConfig.colors.text,
                color: activeConfig.colors.surface || '#fff',
                borderRadius: activeConfig.borderRadius,
                boxShadow: `4px 4px 0px ${activeConfig.colors.shadow || '#1D1D1D'} `
            }}
        >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-none" />
            {Icon && <Icon className="w-6 h-6 transition-transform group-hover:scale-110 group-active:scale-90" />}
            <span className="text-xs relative z-10">{label}</span>
        </button>
    );
};

// 2. Holographic Tilt Card
const TiltCard: React.FC<any> = ({ config, children, className, onClick, id }) => {
    // Merge Global Config with Instance Overrides if ID is provided
    const activeConfig = id && config.overrides?.[id]
        ? { ...config, ...config.overrides[id] }
        : config;

    const [rotate, setRotate] = useState({ x: 0, y: 0 });
    const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // Calculate Rotation (Max 15deg)
        const rotateX = ((y - centerY) / centerY) * -15;
        const rotateY = ((x - centerX) / centerX) * 15;

        setRotate({ x: rotateX, y: rotateY });
        setGlare({ x: (x / rect.width) * 100, y: (y / rect.height) * 100, opacity: 1 });
    };

    const handleMouseLeave = () => {
        setRotate({ x: 0, y: 0 });
        setGlare(prev => ({ ...prev, opacity: 0 }));
    };

    return (
        <div
            onClick={onClick}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`
                relative border - 2 p - 6 transition - transform duration - 100 ease - linear
cursor - pointer overflow - hidden ${className}
`}
            style={{
                backgroundColor: activeConfig.colors.background, // Was black
                borderColor: activeConfig.colors.text, // Was black
                color: activeConfig.colors.text, // Was white? careful logic needed. 
                // Wait, TiltCard was "Holographic" so usually black. 
                // Let's force it to be dark if it's meant to be holographic, 
                // but if we override it to "flat", it should be flat.
                // For now let's respect the config.
                flex: 1, // Ensure it fills
                transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
                boxShadow: `${-rotate.y}px ${rotate.x}px 20px rgba(0, 0, 0, 0.2)`,
                borderRadius: activeConfig.borderRadius
            }}
        >
            {/* Holographic Grid Background */}
            <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                    backgroundImage: `linear - gradient(rgba(68, 255, 255, 0.5) 1px, transparent 1px), linear - gradient(90deg, rgba(68, 255, 255, 0.5) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px',
                    transform: 'scale(1.5)'
                }}
            />

            {/* Content Layer */}
            <div className="relative z-10 text-white drop-shadow-[0_2px_0_rgba(0,0,0,1)]">
                {children}
            </div>

            {/* Glare Effect */}
            <div
                className="absolute inset-0 pointer-events-none mix-blend-overlay transition-opacity duration-300"
                style={{
                    background: `radial - gradient(circle at ${glare.x} % ${glare.y} %, rgba(255, 255, 255, 0.8) 0 %, transparent 60 %)`,
                    opacity: glare.opacity
                }}
            />
        </div>
    );
};

const Dashboard: React.FC<PreviewProps> = ({ config, isInspectorMode, activeTier, onTierChange, onNavigate }) => {
    const [logs, setLogs] = useState<string[]>([]);
    const logContainerRef = useRef<HTMLDivElement>(null);

    // Dynamic Stats State
    const [hwStats, setHwStats] = useState({ cpu: 45, ram: 72 });

    // Effects
    useEffect(() => {
        // Log Streamer
        const logInterval = setInterval(() => {
            const msgs = ["System check...", "Ping 12ms", "Packet verified", "Syncing...", "Encryption OK"];
            const msg = msgs[Math.floor(Math.random() * msgs.length)];
            setLogs(prev => [...prev, `[${new Date().toLocaleTimeString().split(' ')[0]}] ${msg} `].slice(-8));
        }, 800);

        // Hardware Stats Randomizer
        const statInterval = setInterval(() => {
            setHwStats({
                cpu: Math.floor(Math.random() * (60 - 30) + 30),
                ram: Math.floor(Math.random() * (85 - 60) + 60),
            });
        }, 2000);

        return () => {
            clearInterval(logInterval);
            clearInterval(statInterval);
        };
    }, []);

    useEffect(() => {
        if (logContainerRef.current) logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }, [logs]);

    const getTextureClass = () => {
        switch (config.textureType) {
            case 'noise': return 'bg-noise mix-blend-multiply opacity-40';
            case 'dots': return 'bg-dots opacity-30';
            default: return 'hidden';
        }
    };

    return (
        <div
            className="relative w-full h-full overflow-hidden transition-colors duration-500"
            style={{
                backgroundColor: config.colors.background,
                color: config.colors.text,
                fontFamily: config.fontFamily
            }}
        >
            <div className={`absolute inset - 0 pointer - events - none z - 0 ${getTextureClass()} `} />

            {/* Nav */}
            <div className="relative z-50">
                <ComponentWrapper id="nav-pro" isEnabled={isInspectorMode} config={config} label="Global Navigation" type="box" handoff={NAV_HANDOFF}>
                    <NeoNav id="nav-pro" config={config} activeTier={activeTier} onTierChange={onTierChange} />
                </ComponentWrapper>
            </div>

            <div className="absolute inset-0 pt-24 pb-6 px-4 md:px-6 lg:px-8 z-10 overflow-y-auto overflow-x-hidden">
                <div className="max-w-[1600px] mx-auto h-full flex flex-col gap-6">

                    {/* Header */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shrink-0">
                        <div>
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest opacity-60 mb-1">
                                <Shield className="w-3 h-3" /> Secure Connection
                            </div>
                            <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight">Command Center</h1>
                        </div>
                        <NeoButton config={config} className="!px-4 !py-2 !text-sm whitespace-nowrap" onClick={() => onNavigate('command')}>
                            <Command className="w-4 h-4 mr-2" /> Actions
                        </NeoButton>
                    </div>

                    {/* Dashboard Grid */}
                    <div className="grid grid-cols-12 gap-6 flex-1 min-h-[800px] md:min-h-0">

                        {/* Left Column */}
                        <div className="col-span-12 md:col-span-3 lg:col-span-2 flex flex-col gap-4">

                            {/* USER PROFILE -> AVATARS */}
                            <ComponentWrapper id="card-user" isEnabled={isInspectorMode} config={config} label="User Persona" type="box" handoff={USER_PERSONA_HANDOFF}>
                                <NeoCard id="card-user" config={config} variant="surface" className="flex flex-col items-center text-center py-6 cursor-pointer hover:border-neo-pink transition-colors" onClick={() => onNavigate('avatars')}>
                                    <div className="w-20 h-20 rounded-full border-4 mb-4 overflow-hidden relative shadow-lg" style={{ borderColor: config.colors.primary }}>
                                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" className="w-full h-full object-cover" />
                                        <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse" />
                                    </div>
                                    <h3 className="font-bold text-lg leading-tight">Admin User</h3>
                                    <p className="text-xs opacity-60 font-mono uppercase mt-1">Level 5 Access</p>
                                </NeoCard>
                            </ComponentWrapper>

                            {/* Hardware Monitor (Dynamic) */}
                            <ComponentWrapper id="card-hw" isEnabled={isInspectorMode} config={config} label="Hardware Monitor" type="box" handoff={HARDWARE_MONITOR_HANDOFF} className="flex-1 flex flex-col">
                                <NeoCard id="card-hw" config={config} variant="surface" className="flex-1 flex flex-col gap-6 p-4">
                                    <div className="flex items-center justify-between font-bold uppercase text-xs opacity-50">
                                        <span className="flex items-center gap-2"><Cpu className="w-4 h-4" /> Live Hardware</span>
                                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                    </div>
                                    <div className="space-y-6">
                                        <div>
                                            <div className="flex justify-between text-xs font-bold mb-1">
                                                <span>CPU LOAD</span>
                                                <span className="font-mono">{hwStats.cpu}%</span>
                                            </div>
                                            <div className="h-2 w-full bg-black/10 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-green-500 transition-all duration-500 ease-out"
                                                    style={{ width: `${hwStats.cpu}% ` }}
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <div className="flex justify-between text-xs font-bold mb-1">
                                                <span>RAM USAGE</span>
                                                <span className="font-mono">{hwStats.ram}%</span>
                                            </div>
                                            <div className="h-2 w-full bg-black/10 rounded-full overflow-hidden">
                                                <div
                                                    className={`h - full transition - all duration - 500 ease - out ${hwStats.ram > 80 ? 'bg-red-500' : 'bg-yellow-500'} `}
                                                    style={{ width: `${hwStats.ram}% ` }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-auto pt-4 border-t border-dashed border-gray-300">
                                        <div className="flex items-center gap-2 text-[10px] font-mono opacity-50">
                                            <Server className="w-3 h-3" />
                                            <span>us-east-1a // active</span>
                                        </div>
                                    </div>
                                </NeoCard>
                            </ComponentWrapper>

                        </div>

                        {/* Middle Column */}
                        <div className="col-span-12 md:col-span-9 lg:col-span-7 flex flex-col gap-6">

                            {/* RADAR -> CHARTS */}
                            <ComponentWrapper id="card-radar" isEnabled={isInspectorMode} config={config} label="Radar Visualization" type="box" handoff={RADAR_HANDOFF}>
                                <NeoCard id="card-radar" config={config} variant="surface" className="h-[400px] relative overflow-hidden flex items-center justify-center bg-black/5 cursor-pointer hover:border-neo-pink transition-colors" onClick={() => onNavigate('charts')}>
                                    {/* Grid Overlay */}
                                    <div className="absolute inset-0"
                                        style={{
                                            backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.1) 1px, transparent 1px)',
                                            backgroundSize: '40px 40px'
                                        }}
                                    />

                                    <div className="relative w-64 h-64 rounded-full border border-current opacity-40 flex items-center justify-center">
                                        <div className="absolute inset-0 rounded-full animate-spin opacity-30 border-t-2 border-r-2 border-current" style={{ animationDuration: '3s' }} />
                                        <div className="absolute inset-4 rounded-full border border-dashed border-current opacity-20" />
                                        <div className="absolute inset-12 rounded-full border border-current opacity-20" />

                                        {/* Radar Blip */}
                                        <div className="absolute top-1/4 left-1/4 w-3 h-3 rounded-full bg-red-500 animate-ping" />
                                        <div className="absolute top-1/4 left-1/4 w-3 h-3 rounded-full bg-red-500" />
                                    </div>

                                    <div className="absolute bottom-4 right-4 text-right font-mono text-xs">
                                        <div className="opacity-60">LAT: 34.0522 N</div>
                                        <div className="font-bold text-green-600 flex items-center gap-2 justify-end">
                                            <Wifi className="w-3 h-3" /> SIGNAL: STRONG
                                        </div>
                                    </div>
                                </NeoCard>
                            </ComponentWrapper>

                            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[300px]">
                                {/* TERMINAL -> CODE BLOCKS */}
                                <ComponentWrapper id="card-terminal" isEnabled={isInspectorMode} config={config} label="System Terminal" type="box" handoff={TERMINAL_HANDOFF} className="h-full">
                                    <NeoCard id="card-terminal" config={config} variant="surface" className="flex flex-col overflow-hidden font-mono text-xs cursor-pointer hover:border-neo-pink transition-colors h-full" onClick={() => onNavigate('code-blocks')}>
                                        <div className="p-2 border-b border-black/10 flex items-center justify-between bg-black/5">
                                            <span className="opacity-50 font-bold flex items-center gap-2">
                                                <div className="w-2 h-2 rounded-full bg-red-500" />
                                                <div className="w-2 h-2 rounded-full bg-yellow-500" />
                                                <div className="w-2 h-2 rounded-full bg-green-500" />
                                                bash — 80x24
                                            </span>
                                        </div>
                                        <div ref={logContainerRef} className="flex-1 p-4 overflow-y-auto space-y-1 bg-[#1D1D1D] text-green-400 font-medium">
                                            {logs.map((log, i) => <div key={i} className="opacity-80">{log}</div>)}
                                            <div className="animate-pulse flex gap-1">
                                                <span className="text-neo-pink">root@neo-lab:~$</span>
                                                <span className="w-2 h-4 bg-green-400 block" />
                                            </div>
                                        </div>
                                    </NeoCard>
                                </ComponentWrapper>

                                {/* SQUISHY BTNS -> BUTTONS */}
                                <ComponentWrapper id="card-physics" isEnabled={isInspectorMode} config={config} label="Physics Lab" type="box" handoff={SQUISHY_BUTTON_HANDOFF} className="h-full">
                                    <div className="grid grid-cols-2 gap-4 h-full">
                                        <SquishyButton id="card-physics" config={config} label="Deploy" icon={Zap} onClick={() => onNavigate('buttons')} />
                                        <SquishyButton id="card-physics" config={config} label="Scan" icon={Radar} onClick={() => onNavigate('buttons')} />
                                        <SquishyButton id="card-physics" config={config} label="Secure" icon={Lock} onClick={() => onNavigate('buttons')} />
                                        <SquishyButton id="card-physics" config={config} label="Ping" icon={Wifi} onClick={() => onNavigate('buttons')} />
                                    </div>
                                </ComponentWrapper>
                            </div>

                        </div>

                        {/* Right Column */}
                        <div className="col-span-12 lg:col-span-3 flex flex-col gap-6">

                            {/* CHAT -> INPUTS */}
                            <ComponentWrapper id="card-chat" isEnabled={isInspectorMode} config={config} label="Interactive Chat" type="box" handoff={CHAT_HANDOFF}>
                                <NeoCard id="card-chat" config={config} variant="secondary" className="p-0 overflow-hidden flex flex-col h-[400px] cursor-pointer hover:border-neo-pink transition-colors" onClick={() => onNavigate('inputs')}>
                                    <div className="p-4 border-b border-black/10 flex justify-between items-center bg-black/5">
                                        <h3 className="font-black uppercase text-sm">Team Chat</h3>
                                        <div className="w-2 h-2 bg-green-500 rounded-full" />
                                    </div>
                                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white/40">
                                        <div className="bg-white p-3 rounded-tl-xl rounded-tr-xl rounded-br-xl shadow-sm text-xs max-w-[85%]">
                                            System operational. Waiting for command input...
                                        </div>
                                        <div className="bg-neo-dark text-white p-3 rounded-tl-xl rounded-tr-xl rounded-bl-xl shadow-sm text-xs max-w-[85%] ml-auto">
                                            Running diagnostics now.
                                        </div>
                                    </div>
                                    <div className="p-2 border-t border-black/10 flex gap-2 bg-white">
                                        <input type="text" placeholder="Type..." className="flex-1 bg-black/5 p-2 rounded text-xs outline-none focus:bg-black/10 transition-colors" />
                                        <button className="p-2 bg-black text-white rounded hover:scale-105 active:scale-95 transition-transform"><Send className="w-3 h-3" /></button>
                                    </div>
                                </NeoCard>
                            </ComponentWrapper>

                            {/* TILT CARD -> MODALS */}
                            <ComponentWrapper id="card-tilt" isEnabled={isInspectorMode} config={config} label="Heavy Hologram" type="box" handoff={TILT_CARD_HANDOFF}>
                                <TiltCard id="card-tilt" config={config} className="h-64 flex flex-col items-center justify-center p-6 text-center" onClick={() => onNavigate('modals')}>
                                    <Globe className="w-24 h-24 mb-4 text-neo-cyan animate-pulse-custom" />
                                    <h3 className="font-black text-2xl uppercase tracking-tighter">Global<br />Hologram</h3>
                                    <div className="mt-4 flex items-center gap-2 text-[10px] font-bold uppercase opacity-60 bg-white/10 px-3 py-1 rounded-full border border-white/20">
                                        <div className="w-3 h-3 animate-bounce"><MousePointer2 className="w-full h-full" /></div> Interactive Tilt
                                    </div>
                                </TiltCard>
                            </ComponentWrapper>

                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export const PreviewPro: React.FC<PreviewProps> = ({
    config: initialConfig,
    isInspectorMode,
    activeTier,
    onTierChange,
    onNavigate
}) => {
    // 1. Initialize History Hook
    const {
        config,
        pushState,
        undo,
        redo,
        canUndo,
        canRedo
    } = useDesignHistory(initialConfig);

    // 2. Local State for Controls
    const [savedThemes, setSavedThemes] = useState<any[]>([]); // simplified type for now
    const [isAnatomyMode, setIsAnatomyMode] = useState(false);

    // 3. Wrapper for setConfig to be compatible with Controls
    const setConfig = (value: React.SetStateAction<TextureConfig>) => {
        if (typeof value === 'function') {
            pushState(value(config));
        } else {
            pushState(value);
        }
    };

    const handleNavigate = (id: string) => {
        onNavigate(id);
    };

    return (
        <div className="flex h-screen w-full overflow-hidden bg-gray-100 font-sans text-neo-dark selection:bg-neo-pink selection:text-white">
            {/* LEFT: Controls (30%) */}
            <div className="w-[30%] min-w-[320px] max-w-[400px] h-full z-20 shadow-2xl relative">
                <Controls
                    config={config}
                    setConfig={setConfig}
                    // History
                    undo={undo}
                    redo={redo}
                    canUndo={canUndo}
                    canRedo={canRedo}

                    // View Modes
                    isInspectorMode={isInspectorMode}
                    setIsInspectorMode={() => { }} // Controlled by parent usually, but here prop is boolean

                    isAnatomyMode={isAnatomyMode}
                    setIsAnatomyMode={setIsAnatomyMode}

                    // Themes
                    savedThemes={savedThemes}
                    setSavedThemes={setSavedThemes}

                    onOpenExport={() => console.log('Export clicked')}
                />
            </div>

            {/* RIGHT: Preview Area (70%) */}
            <div className="flex-1 h-full relative overflow-hidden bg-gray-100">
                <Dashboard
                    config={config}
                    isInspectorMode={isInspectorMode}
                    activeTier={activeTier}
                    onTierChange={onTierChange}
                    onNavigate={handleNavigate}
                />
            </div>
        </div>
    );
};