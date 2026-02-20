import React from 'react';
import { TextureConfig } from '../../types';
import { Activity, Magnet, MousePointer2, Type, Zap, Navigation, PanelLeft, LayoutList, Maximize2, BarChart3, Hash, Upload, CircleDot, Layers } from 'lucide-react';

interface PhysicsControlsProps {
    config: TextureConfig;
    setConfig: React.Dispatch<React.SetStateAction<TextureConfig>>;
    currentView?: string;
}

export const PhysicsControls: React.FC<PhysicsControlsProps> = ({ config, setConfig, currentView = 'home' }) => {

    // Helper to update nested physics config
    const updatePhysics = (category: keyof TextureConfig['physics'], key: string, value: number) => {
        const basePhysics = config.physics || {}; // Safety check
        const categoryPhysics = basePhysics[category] || {};

        setConfig(prev => ({
            ...prev,
            physics: {
                ...prev.physics,
                [category]: {
                    ...prev.physics[category],
                    [key]: value
                }
            }
        }));
    };

    const renderButtonControls = () => {
        const p = config.physics?.buttons || { mass: 1, tension: 170, friction: 12, magnetic: 0.5 };
        return (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <div className="p-3 bg-neo-cyan/10 border border-neo-cyan/30 rounded mb-4">
                    <h4 className="flex items-center gap-2 text-neo-cyan font-black uppercase text-[10px] tracking-widest mb-1">
                        <Magnet className="w-3 h-3" /> Magnetic Field
                    </h4>
                    <p className="text-[10px] opacity-70">
                        Adjust how buttons pull towards the cursor. High tension means snappy return.
                    </p>
                </div>

                <div className="space-y-4">
                    <ControlSlider label="Magnet Strength" value={p.magnetic} min={0} max={2} step={0.1} onChange={(v) => updatePhysics('buttons', 'magnetic', v)} />
                    <ControlSlider label="Tension (Snap)" value={p.tension} min={50} max={500} step={10} onChange={(v) => updatePhysics('buttons', 'tension', v)} />
                    <ControlSlider label="Friction (Damping)" value={p.friction} min={0} max={100} step={1} onChange={(v) => updatePhysics('buttons', 'friction', v)} />
                    <ControlSlider label="Mass (Weight)" value={p.mass} min={0.1} max={5} step={0.1} onChange={(v) => updatePhysics('buttons', 'mass', v)} />
                </div>
            </div>
        );
    };

    const renderInputControls = () => {
        const p = config.physics?.inputs || { elasticity: 0.1, shake: 0, glow: 0.5, spotlight: 200 };
        return (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <div className="p-3 bg-neo-pink/10 border border-neo-pink/30 rounded mb-4">
                    <h4 className="flex items-center gap-2 text-neo-pink font-black uppercase text-[10px] tracking-widest mb-1">
                        <Zap className="w-3 h-3" /> Elastic Typing
                    </h4>
                    <p className="text-[10px] opacity-70">
                        Inputs react to keystrokes with scale and glow.
                    </p>
                </div>
                <div className="space-y-4">
                    <ControlSlider label="Elasticity (Scale)" value={p.elasticity} min={0} max={0.5} step={0.05} onChange={(v) => updatePhysics('inputs', 'elasticity', v)} />
                    <ControlSlider label="Glow Intensity" value={p.glow} min={0} max={1} step={0.1} onChange={(v) => updatePhysics('inputs', 'glow', v)} />
                    <ControlSlider label="Spotlight Size" value={p.spotlight} min={50} max={500} step={10} onChange={(v) => updatePhysics('inputs', 'spotlight', v)} />
                    <ControlSlider label="Error Shake" value={p.shake} min={0} max={20} step={1} onChange={(v) => updatePhysics('inputs', 'shake', v)} />
                </div>
            </div>
        );
    };

    const renderTypographyControls = () => {
        const p = config.physics?.typography || { weight: 400, slant: 0 };
        return (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <div className="p-3 bg-white/10 border border-white/20 rounded mb-4">
                    <h4 className="flex items-center gap-2 text-white font-black uppercase text-[10px] tracking-widest mb-1">
                        <Type className="w-3 h-3" /> Variable Font Axis
                    </h4>
                </div>
                <div className="space-y-4">
                    <ControlSlider label="Weight" value={p.weight} min={100} max={900} step={10} onChange={(v) => updatePhysics('typography', 'weight', v)} />
                    <ControlSlider label="Slant" value={p.slant} min={-15} max={0} step={1} onChange={(v) => updatePhysics('typography', 'slant', v)} />
                </div>
            </div>
        );
    };

    // --- Phase 1: Badges ---
    const renderBadgeControls = () => {
        const p = config.physics?.badges || { repellant: 0, stiffness: 0 };
        return (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <div className="p-3 bg-neo-yellow/10 border border-neo-yellow/30 rounded mb-4">
                    <h4 className="flex items-center gap-2 text-neo-yellow font-black uppercase text-[10px] tracking-widest mb-1">
                        <CircleDot className="w-3 h-3" /> Collision Physics
                    </h4>
                    <p className="text-[10px] opacity-70">
                        Make badges draggable with elastic snap-back.
                    </p>
                </div>
                <div className="space-y-4">
                    <ControlSlider label="Drag Force" value={p.repellant} min={0} max={2} step={0.1} onChange={(v) => updatePhysics('badges', 'repellant', v)} />
                    <ControlSlider label="Snap Stiffness" value={p.stiffness} min={0} max={500} step={10} onChange={(v) => updatePhysics('badges', 'stiffness', v)} />
                </div>
            </div>
        );
    };

    // --- Phase 2: Navbar ---
    const renderNavbarControls = () => {
        const p = config.physics?.navbar || { refraction: 0 };
        return (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded mb-4">
                    <h4 className="flex items-center gap-2 text-blue-400 font-black uppercase text-[10px] tracking-widest mb-1">
                        <Navigation className="w-3 h-3" /> Glass Refraction
                    </h4>
                    <p className="text-[10px] opacity-70">
                        Dynamic blur & opacity respond to scroll position.
                    </p>
                </div>
                <div className="space-y-4">
                    <ControlSlider label="Refraction" value={p.refraction} min={0} max={20} step={1} onChange={(v) => updatePhysics('navbar', 'refraction', v)} />
                </div>
            </div>
        );
    };

    // --- Phase 2: Sidebar ---
    const renderSidebarControls = () => {
        const p = config.physics?.sidebar || { push: 0 };
        return (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded mb-4">
                    <h4 className="flex items-center gap-2 text-emerald-400 font-black uppercase text-[10px] tracking-widest mb-1">
                        <PanelLeft className="w-3 h-3" /> 3D Curtain Push
                    </h4>
                    <p className="text-[10px] opacity-70">
                        Sidebar folds in 3D on collapse like a door.
                    </p>
                </div>
                <div className="space-y-4">
                    <ControlSlider label="Push Depth" value={p.push} min={0} max={30} step={1} onChange={(v) => updatePhysics('sidebar', 'push', v)} />
                </div>
            </div>
        );
    };

    // --- Phase 2: Tabs ---
    const renderTabsControls = () => {
        const p = config.physics?.tabs || { elasticity: 0 };
        return (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <div className="p-3 bg-violet-500/10 border border-violet-500/30 rounded mb-4">
                    <h4 className="flex items-center gap-2 text-violet-400 font-black uppercase text-[10px] tracking-widest mb-1">
                        <LayoutList className="w-3 h-3" /> Liquid Underline
                    </h4>
                    <p className="text-[10px] opacity-70">
                        Active indicator morphs between tabs with spring physics.
                    </p>
                </div>
                <div className="space-y-4">
                    <ControlSlider label="Elasticity" value={p.elasticity} min={0} max={2} step={0.1} onChange={(v) => updatePhysics('tabs', 'elasticity', v)} />
                </div>
            </div>
        );
    };

    // --- Phase 2: Modals ---
    const renderModalControls = () => {
        const p = config.physics?.modals || { depth: 0 };
        return (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <div className="p-3 bg-orange-500/10 border border-orange-500/30 rounded mb-4">
                    <h4 className="flex items-center gap-2 text-orange-400 font-black uppercase text-[10px] tracking-widest mb-1">
                        <Maximize2 className="w-3 h-3" /> Depth of Field
                    </h4>
                    <p className="text-[10px] opacity-70">
                        Modal bounces in with enhanced blur and depth shadow.
                    </p>
                </div>
                <div className="space-y-4">
                    <ControlSlider label="Depth" value={p.depth} min={0} max={20} step={1} onChange={(v) => updatePhysics('modals', 'depth', v)} />
                </div>
            </div>
        );
    };

    // --- Phase 3: Charts ---
    const renderChartControls = () => {
        const p = config.physics?.charts || { morph: 0 };
        return (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded mb-4">
                    <h4 className="flex items-center gap-2 text-amber-400 font-black uppercase text-[10px] tracking-widest mb-1">
                        <BarChart3 className="w-3 h-3" /> Data Morph
                    </h4>
                    <p className="text-[10px] opacity-70">
                        Bars grow with staggered spring animation on mount.
                    </p>
                </div>
                <div className="space-y-4">
                    <ControlSlider label="Morph" value={p.morph} min={0} max={2} step={0.1} onChange={(v) => updatePhysics('charts', 'morph', v)} />
                </div>
            </div>
        );
    };

    // --- Phase 3: Stats ---
    const renderStatsControls = () => {
        const p = config.physics?.stats || { odometer: 0 };
        return (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded mb-4">
                    <h4 className="flex items-center gap-2 text-rose-400 font-black uppercase text-[10px] tracking-widest mb-1">
                        <Hash className="w-3 h-3" /> Odometer
                    </h4>
                    <p className="text-[10px] opacity-70">
                        Numbers count up with spring physics on render.
                    </p>
                </div>
                <div className="space-y-4">
                    <ControlSlider label="Odometer Speed" value={p.odometer} min={0} max={2} step={0.1} onChange={(v) => updatePhysics('stats', 'odometer', v)} />
                </div>
            </div>
        );
    };

    // --- Phase 3: Upload ---
    const renderUploadControls = () => {
        const p = config.physics?.upload || { vortex: 0 };
        return (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <div className="p-3 bg-teal-500/10 border border-teal-500/30 rounded mb-4">
                    <h4 className="flex items-center gap-2 text-teal-400 font-black uppercase text-[10px] tracking-widest mb-1">
                        <Upload className="w-3 h-3" /> Vortex Effect
                    </h4>
                    <p className="text-[10px] opacity-70">
                        Upload icon spins and dropzone pulses on drag.
                    </p>
                </div>
                <div className="space-y-4">
                    <ControlSlider label="Vortex" value={p.vortex} min={0} max={2} step={0.1} onChange={(v) => updatePhysics('upload', 'vortex', v)} />
                </div>
            </div>
        );
    };

    // --- Phase 1: Sliders ---
    const renderSliderControls = () => {
        const tension = config.physics?.buttons?.tension || 200;
        const friction = config.physics?.buttons?.friction || 20;
        return (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <div className="p-3 bg-indigo-500/10 border border-indigo-500/30 rounded mb-4">
                    <h4 className="flex items-center gap-2 text-indigo-400 font-black uppercase text-[10px] tracking-widest mb-1">
                        <Zap className="w-3 h-3" /> String Tension
                    </h4>
                    <p className="text-[10px] opacity-70">
                        Controls the tension and bounce of the physics slider thumb.
                    </p>
                </div>
                <div className="space-y-4">
                    <ControlSlider label="Tension (Spring)" value={tension} min={50} max={500} step={10} onChange={(v) => updatePhysics('buttons', 'tension', v)} />
                    <ControlSlider label="Friction (Damping)" value={friction} min={0} max={50} step={1} onChange={(v) => updatePhysics('buttons', 'friction', v)} />
                </div>
            </div>
        );
    };

    // Map of all supported views
    const physicsViews: Record<string, (() => React.ReactElement) | undefined> = {
        buttons: renderButtonControls,
        inputs: renderInputControls,
        typography: renderTypographyControls,
        badges: renderBadgeControls,
        navbar: renderNavbarControls,
        navigation: renderNavbarControls,
        sidebar: renderSidebarControls,
        tabs: renderTabsControls,
        modals: renderModalControls,
        modal: renderModalControls,
        charts: renderChartControls,
        chart: renderChartControls,
        stats: renderStatsControls,
        'stats-card': renderStatsControls,
        upload: renderUploadControls,
        fileupload: renderUploadControls,
        'file-upload': renderUploadControls,
        sliders: renderSliderControls,
    };

    const activeRenderer = physicsViews[currentView];

    return (
        <div className="border-b border-white/10 last:border-b-0 pb-12">
            <div className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-3 font-bold uppercase text-xs tracking-widest text-white">
                    <Activity className="w-4 h-4" />
                    Physics Engine <span className="text-white/30 text-[10px] ml-2">[{currentView}]</span>
                </div>
            </div>

            <div className="px-4 pt-2 text-xs text-slate-400">
                {activeRenderer ? activeRenderer() : (
                    <div className="text-center py-8 opacity-50 border border-dashed border-white/10 rounded-lg">
                        <Activity className="w-8 h-8 mx-auto mb-2 opacity-20" />
                        <p>No specific physics modules available for <span className="text-neo-cyan">{currentView}</span>.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

const ControlSlider = ({ label, value, min, max, step, onChange }: { label: string, value: number, min: number, max: number, step: number, onChange: (val: number) => void }) => (
    <div>
        <div className="flex justify-between mb-1">
            <span className="font-bold uppercase text-[10px] tracking-wider opacity-70">{label}</span>
            <span className="font-mono text-[10px] text-neo-pink">{value}</span>
        </div>
        <input
            type="range"
            min={min} max={max} step={step}
            value={value}
            onChange={(e) => onChange(parseFloat(e.target.value))}
            className="w-full accent-neo-pink h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
        />
    </div>
);
