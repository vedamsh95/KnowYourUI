import React from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoButton } from '../NeoComponents';
import { InspectableItem } from '../InspectableItem';
import {
    MousePointer2, Move, Loader2, Ban,
    ArrowRight, Send, Trash2, Magnet
} from 'lucide-react';
import { MagneticButton } from '../physics/MagneticButton';
import { PhysicsTweaker } from '../physics/PhysicsTweaker';

interface ButtonShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const ButtonShowcase: React.FC<ButtonShowcaseProps> = ({ config }) => {
    const [magnetStrength, setMagnetStrength] = React.useState(0.5);
    const [stiffness, setStiffness] = React.useState(150);
    const [damping, setDamping] = React.useState(15);
    const [mass, setMass] = React.useState(1);

    return (
        <MatrixLayout
            title="Buttons"
            description="The primary action element. Buttons trigger events and guide users."
            variant="matrix"
            columns={['Primary', 'Secondary', 'Surface', 'Destructive', 'Link']}
            rows={['Default', 'With Icon', 'Loading', 'Disabled']}
        >
            {/* Default Row */}
            <div className="grid grid-cols-5 gap-8 items-center justify-items-center w-full">
                <InspectableItem component="NeoButton" componentProps={{ variant: 'primary' }} childrenText="Primary" config={config} label="Primary Default">
                    <NeoButton config={config} variant="primary">Primary</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'secondary' }} childrenText="Secondary" config={config} label="Secondary Default">
                    <NeoButton config={config} variant="secondary">Secondary</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'surface' }} childrenText="Surface" config={config} label="Surface Default">
                    <NeoButton config={config} variant="surface">Surface</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'destructive' }} childrenText="Destructive" config={config} label="Destructive Default">
                    <NeoButton config={config} variant="destructive">Destructive</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'link' }} childrenText="Link" config={config} label="Link Default">
                    <NeoButton config={config} variant="link">Link</NeoButton>
                </InspectableItem>
            </div>

            {/* With Icon Row */}
            <div className="grid grid-cols-5 gap-8 items-center justify-items-center w-full">
                <InspectableItem component="NeoButton" componentProps={{ variant: 'primary' }} childrenText="<Send size={16} className='mr-2' />Send" config={config} label="Primary + Icon">
                    <NeoButton config={config} variant="primary"><Send size={16} className="mr-2" />Send</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'secondary' }} childrenText="<Move size={16} className='mr-2' />Move" config={config} label="Secondary + Icon">
                    <NeoButton config={config} variant="secondary"><Move size={16} className="mr-2" />Move</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'surface' }} childrenText="<MousePointer2 size={16} className='mr-2' />Click" config={config} label="Surface + Icon">
                    <NeoButton config={config} variant="surface"><MousePointer2 size={16} className="mr-2" />Click</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'destructive' }} childrenText="<Trash2 size={16} className='mr-2' />Delete" config={config} label="Destructive + Icon">
                    <NeoButton config={config} variant="destructive"><Trash2 size={16} className="mr-2" />Delete</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'link' }} childrenText="Next <ArrowRight size={16} className='ml-1' />" config={config} label="Link + Icon">
                    <NeoButton config={config} variant="link">Next <ArrowRight size={16} className="ml-1" /></NeoButton>
                </InspectableItem>
            </div>

            {/* Loading Row */}
            <div className="grid grid-cols-5 gap-8 items-center justify-items-center w-full">
                <InspectableItem component="NeoButton" componentProps={{ variant: 'primary', loading: true }} childrenText="Primary" config={config} label="Primary Loading">
                    <NeoButton config={config} variant="primary" loading>Primary</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'secondary', loading: true }} childrenText="Secondary" config={config} label="Secondary Loading">
                    <NeoButton config={config} variant="secondary" loading>Secondary</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'surface', loading: true }} childrenText="Surface" config={config} label="Surface Loading">
                    <NeoButton config={config} variant="surface" loading>Surface</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'destructive', loading: true }} childrenText="Destructive" config={config} label="Destructive Loading">
                    <NeoButton config={config} variant="destructive" loading>Destructive</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'link', loading: true }} childrenText="Link" config={config} label="Link Loading">
                    <NeoButton config={config} variant="link" loading>Link</NeoButton>
                </InspectableItem>
            </div>

            {/* Disabled Row */}
            <div className="grid grid-cols-5 gap-8 items-center justify-items-center w-full">
                <InspectableItem component="NeoButton" componentProps={{ variant: 'primary', disabled: true }} childrenText="Disabled" config={config} label="Primary Disabled">
                    <NeoButton config={config} variant="primary" disabled><Ban size={16} className="mr-2" />Disabled</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'secondary', disabled: true }} childrenText="Disabled" config={config} label="Secondary Disabled">
                    <NeoButton config={config} variant="secondary" disabled>Disabled</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'surface', disabled: true }} childrenText="Disabled" config={config} label="Surface Disabled">
                    <NeoButton config={config} variant="surface" disabled>Disabled</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'destructive', disabled: true }} childrenText="Disabled" config={config} label="Destructive Disabled">
                    <NeoButton config={config} variant="destructive" disabled>Disabled</NeoButton>
                </InspectableItem>
                <InspectableItem component="NeoButton" componentProps={{ variant: 'link', disabled: true }} childrenText="Disabled" config={config} label="Link Disabled">
                    <NeoButton config={config} variant="link" disabled>Disabled</NeoButton>
                </InspectableItem>
            </div>

            {/* Sizes Row (Special) */}
            <div className="col-span-full mt-12 pt-12 border-t border-white/10 w-full">
                <h3 className="text-sm font-bold uppercase tracking-wider opacity-60 mb-8 text-center text-white">Sizes</h3>
                <div className="flex flex-wrap items-center justify-center gap-8">
                    <InspectableItem component="NeoButton" componentProps={{ size: 'xs', variant: 'primary' }} childrenText="XS Button" config={config} label="XS Size">
                        <NeoButton config={config} size="xs" variant="primary">XS Button</NeoButton>
                    </InspectableItem>
                    <InspectableItem component="NeoButton" componentProps={{ size: 's', variant: 'primary' }} childrenText="Small Button" config={config} label="Small Size">
                        <NeoButton config={config} size="s" variant="primary">Small Button</NeoButton>
                    </InspectableItem>
                    <InspectableItem component="NeoButton" componentProps={{ size: 'm', variant: 'primary' }} childrenText="Medium Button" config={config} label="Medium Size">
                        <NeoButton config={config} size="m" variant="primary">Medium Button</NeoButton>
                    </InspectableItem>
                    <InspectableItem component="NeoButton" componentProps={{ size: 'l', variant: 'primary' }} childrenText="Large Button" config={config} label="Large Size">
                        <NeoButton config={config} size="l" variant="primary">Large Button</NeoButton>
                    </InspectableItem>
                    <InspectableItem component="NeoButton" componentProps={{ size: 'xl', variant: 'primary' }} childrenText="XL Button" config={config} label="XL Size">
                        <NeoButton config={config} size="xl" variant="primary">XL Button</NeoButton>
                    </InspectableItem>
                </div>
            </div>

            {/* Physics Lab */}
            <div className="col-span-full mt-12 pt-12 border-t border-white/10 w-full">
                <div className="flex flex-col lg:flex-row gap-12 items-start justify-center">
                    {/* Tweaker Panel */}
                    <div className="w-full lg:w-1/3">
                        <PhysicsTweaker
                            title="Magnetic Physics Lab"
                            params={[
                                { label: "Magnetic Strength", value: magnetStrength, min: 0, max: 2, step: 0.1, onChange: setMagnetStrength },
                                { label: "Spring Stiffness", value: stiffness, min: 10, max: 500, step: 10, onChange: setStiffness },
                                { label: "Spring Damping", value: damping, min: 0, max: 100, step: 1, onChange: setDamping },
                                { label: "Mass", value: mass, min: 0.1, max: 5, step: 0.1, onChange: setMass },
                            ]}
                            onReset={() => {
                                setMagnetStrength(0.5);
                                setStiffness(150);
                                setDamping(15);
                                setMass(1);
                            }}
                        />
                    </div>

                    {/* Playground Area */}
                    <div className="w-full lg:w-2/3 min-h-[400px] bg-white/5 rounded-xl border border-white/10 flex flex-col items-center justify-center gap-12 relative overflow-hidden">
                        <div className="absolute inset-0 bg-grid-white/[0.05]" />

                        <div className="flex flex-wrap justify-center gap-16 relative z-10">
                            <MagneticButton
                                magneticStrength={magnetStrength}
                                springStiffness={stiffness}
                                springDamping={damping}
                                mass={mass}
                                className="bg-neo-cyan text-neo-dark font-bold px-8 py-4 rounded-full shadow-[0_0_20px_cyan] hover:shadow-[0_0_40px_cyan] transition-shadow"
                            >
                                <Magnet className="mr-2 w-4 h-4" />
                                Test Subject Alpha
                            </MagneticButton>

                            <MagneticButton
                                magneticStrength={magnetStrength * 1.5}
                                springStiffness={stiffness}
                                springDamping={damping}
                                mass={mass}
                                className="bg-neo-pink text-white font-bold px-8 py-4 rounded-xl border-2 border-white shadow-[4px_4px_0px_white]"
                            >
                                <Move className="mr-2 w-4 h-4" />
                                Test Subject Beta
                            </MagneticButton>
                        </div>

                        <div className="text-center space-y-2 opacity-50">
                            <p className="text-xs font-mono text-neo-cyan uppercase">
                                Distance: Automatic (50px proximity)
                            </p>
                            <p className="text-[10px] max-w-xs mx-auto">
                                Move your cursor near the buttons to see the magnetic pull.
                                Increase strength for stronger pull, stiffness for faster snap, damping for less oscillation.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

        </MatrixLayout>
    );
};
