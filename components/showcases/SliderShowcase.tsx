import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoSlider } from '../NeoComponents';
import { TensionSlider } from '../physics/TensionSlider';
import { PhysicsTweaker } from '../physics/PhysicsTweaker';
import { Volume2, Sun, Gauge, Thermometer, Zap } from 'lucide-react';
import { InspectableItem } from '../InspectableItem';

interface SliderShowcaseProps {
    config: TextureConfig;
}

export const SliderShowcase: React.FC<SliderShowcaseProps> = ({ config }) => {
    // Standard sliders
    const [volume, setVolume] = useState(65);
    const [brightness, setBrightness] = useState(40);
    const [speed, setSpeed] = useState(80);

    // Range slider
    const [priceRange, setPriceRange] = useState<[number, number]>([20, 80]);
    const [tempRange, setTempRange] = useState<[number, number]>([18, 26]);

    // Tick slider
    const [tickVal, setTickVal] = useState(50);
    const [stepVal, setStepVal] = useState(4);

    // Physics sliders
    const [phys1, setPhys1] = useState(50);
    const [phys2, setPhys2] = useState(30);
    const [phys3, setPhys3] = useState(70);
    const [tension, setTension] = useState(200);
    const [friction, setFriction] = useState(20);
    const [mass, setMass] = useState(1);

    return (
        <MatrixLayout
            title="Sliders"
            description="Range controls for continuous values. Supports single, range, ticks, and physics modes."
            variant="matrix"
            columns={['Standard', 'Range', 'With Ticks']}
            rows={['Variations', 'Inputs', 'Physics']}
        >
            {/* ═══════════ SECTION 1: Standard Sliders ═══════════ */}
            <div className="col-span-full w-full">
                <h3 className="text-sm font-bold uppercase tracking-wider opacity-60 mb-8 text-center text-white">
                    Standard Sliders
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                    {/* Volume */}
                    <InspectableItem component="NeoSlider" componentProps={{ min: 0, max: 100 }} config={config} label="Volume Slider">
                        <div className="space-y-3 p-4 rounded-xl bg-white/5 border border-white/10">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Volume2 size={14} className="opacity-50" style={{ color: config.colors.text }} />
                                    <span className="text-xs font-bold uppercase tracking-wider opacity-70" style={{ color: config.colors.text }}>Volume</span>
                                </div>
                                <span className="font-mono text-xs font-bold" style={{ color: config.colors.primary }}>{volume}%</span>
                            </div>
                            <NeoSlider config={config} value={volume} onChange={setVolume} min={0} max={100} />
                        </div>
                    </InspectableItem>

                    {/* Brightness */}
                    <InspectableItem component="NeoSlider" componentProps={{ min: 0, max: 100 }} config={config} label="Brightness Slider">
                        <div className="space-y-3 p-4 rounded-xl bg-white/5 border border-white/10">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Sun size={14} className="opacity-50" style={{ color: config.colors.text }} />
                                    <span className="text-xs font-bold uppercase tracking-wider opacity-70" style={{ color: config.colors.text }}>Brightness</span>
                                </div>
                                <span className="font-mono text-xs font-bold" style={{ color: config.colors.primary }}>{brightness}%</span>
                            </div>
                            <NeoSlider config={config} value={brightness} onChange={setBrightness} min={0} max={100} />
                        </div>
                    </InspectableItem>

                    {/* Speed */}
                    <InspectableItem component="NeoSlider" componentProps={{ min: 0, max: 100 }} config={config} label="Speed Slider">
                        <div className="space-y-3 p-4 rounded-xl bg-white/5 border border-white/10">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Gauge size={14} className="opacity-50" style={{ color: config.colors.text }} />
                                    <span className="text-xs font-bold uppercase tracking-wider opacity-70" style={{ color: config.colors.text }}>Speed</span>
                                </div>
                                <span className="font-mono text-xs font-bold" style={{ color: config.colors.primary }}>{speed}%</span>
                            </div>
                            <NeoSlider config={config} value={speed} onChange={setSpeed} min={0} max={100} />
                        </div>
                    </InspectableItem>
                </div>
            </div>

            {/* ═══════════ SECTION 2: Range Sliders ═══════════ */}
            <div className="col-span-full mt-12 pt-12 border-t border-white/10 w-full">
                <h3 className="text-sm font-bold uppercase tracking-wider opacity-60 mb-8 text-center text-white">
                    Range Sliders
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
                    {/* Price Range */}
                    <InspectableItem component="NeoSlider" componentProps={{ min: 0, max: 100, showInputs: true }} config={config} label="Price Range">
                        <div className="space-y-3 p-4 rounded-xl bg-white/5 border border-white/10">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-bold uppercase tracking-wider opacity-70" style={{ color: config.colors.text }}>Price Range</span>
                                <span className="font-mono text-xs font-bold" style={{ color: config.colors.primary }}>${priceRange[0]} – ${priceRange[1]}</span>
                            </div>
                            <NeoSlider config={config} value={priceRange} onChange={setPriceRange} min={0} max={100} showInputs />
                        </div>
                    </InspectableItem>

                    {/* Temperature Range */}
                    <InspectableItem component="NeoSlider" componentProps={{ min: 0, max: 40, showInputs: true }} config={config} label="Temp Range">
                        <div className="space-y-3 p-4 rounded-xl bg-white/5 border border-white/10">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Thermometer size={14} className="opacity-50" style={{ color: config.colors.text }} />
                                    <span className="text-xs font-bold uppercase tracking-wider opacity-70" style={{ color: config.colors.text }}>Temperature</span>
                                </div>
                                <span className="font-mono text-xs font-bold" style={{ color: config.colors.primary }}>{tempRange[0]}° – {tempRange[1]}°</span>
                            </div>
                            <NeoSlider config={config} value={tempRange} onChange={setTempRange} min={0} max={40} showInputs />
                        </div>
                    </InspectableItem>
                </div>
            </div>

            {/* ═══════════ SECTION 3: Sliders with Ticks & Steps ═══════════ */}
            <div className="col-span-full mt-12 pt-12 border-t border-white/10 w-full">
                <h3 className="text-sm font-bold uppercase tracking-wider opacity-60 mb-8 text-center text-white">
                    With Ticks & Steps
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
                    {/* Continuous Ticks */}
                    <InspectableItem component="NeoSlider" componentProps={{ step: 10, showTicks: true }} config={config} label="Tick Slider">
                        <div className="space-y-3 p-4 rounded-xl bg-white/5 border border-white/10">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-bold uppercase tracking-wider opacity-70" style={{ color: config.colors.text }}>Ticks (step 10)</span>
                                <span className="font-mono text-xs font-bold" style={{ color: config.colors.primary }}>{tickVal}</span>
                            </div>
                            <NeoSlider config={config} value={tickVal} onChange={setTickVal} min={0} max={100} step={10} showTicks showInputs />
                        </div>
                    </InspectableItem>

                    {/* Step Slider */}
                    <InspectableItem component="NeoSlider" componentProps={{ min: 1, max: 5, step: 1, showTicks: true }} config={config} label="Step Slider">
                        <div className="space-y-3 p-4 rounded-xl bg-white/5 border border-white/10">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-bold uppercase tracking-wider opacity-70" style={{ color: config.colors.text }}>Rating (1–5)</span>
                                <span className="font-mono text-xs font-bold" style={{ color: config.colors.primary }}>{stepVal} / 5</span>
                            </div>
                            <NeoSlider config={config} value={stepVal} onChange={setStepVal} min={1} max={5} step={1} showTicks showInputs />
                        </div>
                    </InspectableItem>
                </div>
            </div>

            {/* ═══════════ SECTION 4: Physics Lab ═══════════ */}
            <div className="col-span-full mt-12 pt-12 border-t border-white/10 w-full">
                <div className="flex flex-col lg:flex-row gap-12 items-start justify-center">
                    {/* Tweaker Panel */}
                    <div className="w-full lg:w-1/3">
                        <PhysicsTweaker
                            title="String Physics Lab"
                            params={[
                                { label: "String Tension", value: tension, min: 50, max: 500, step: 10, onChange: setTension },
                                { label: "Friction (Damping)", value: friction, min: 0, max: 50, step: 1, onChange: setFriction },
                                { label: "Mass", value: mass, min: 0.1, max: 5, step: 0.1, onChange: setMass },
                            ]}
                            onReset={() => {
                                setTension(200);
                                setFriction(20);
                                setMass(1);
                            }}
                        />
                    </div>

                    {/* Playground Area */}
                    <div className="w-full lg:w-2/3 min-h-[350px] bg-white/5 rounded-xl border border-white/10 flex flex-col items-center justify-center gap-10 p-8 relative overflow-hidden">
                        <div className="absolute inset-0 bg-grid-white/[0.05]" />

                        <div className="w-full max-w-md space-y-8 relative z-10">
                            {/* Standard Tension */}
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs uppercase font-bold text-slate-400">
                                    <span className="flex items-center gap-1.5">
                                        <Zap size={12} className="text-neo-cyan" /> Tension Slider
                                    </span>
                                    <span className="font-mono text-neo-cyan">{phys1}%</span>
                                </div>
                                <TensionSlider value={phys1} onChange={setPhys1} tension={tension} friction={friction} mass={mass} className="text-neo-cyan" />
                            </div>

                            {/* High Tension */}
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs uppercase font-bold text-slate-400">
                                    <span className="flex items-center gap-1.5">
                                        <Zap size={12} className="text-neo-pink" /> High Tension (1.5×)
                                    </span>
                                    <span className="font-mono text-neo-pink">{phys2}%</span>
                                </div>
                                <TensionSlider value={phys2} onChange={setPhys2} tension={tension * 1.5} friction={friction * 1.2} mass={mass} className="text-neo-pink" />
                            </div>

                            {/* Low Tension */}
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs uppercase font-bold text-slate-400">
                                    <span className="flex items-center gap-1.5">
                                        <Zap size={12} className="text-neo-yellow" /> Loose (0.5× Tension)
                                    </span>
                                    <span className="font-mono text-neo-yellow">{phys3}%</span>
                                </div>
                                <TensionSlider value={phys3} onChange={setPhys3} tension={tension * 0.5} friction={Math.max(1, friction * 0.5)} mass={mass * 2} className="text-neo-yellow" />
                            </div>
                        </div>

                        <div className="text-center space-y-2 opacity-50 relative z-10">
                            <p className="text-xs font-mono text-neo-cyan uppercase">
                                Drag the handles to feel the tension
                            </p>
                            <p className="text-[10px] max-w-xs mx-auto">
                                Adjust tension, friction and mass in the panel to change how the slider responds. Higher tension = snappier, lower friction = bouncier.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

        </MatrixLayout>
    );
};
