import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoTypography } from '../preview/NeoTypography';
import { XYPad } from '../physics/XYPad';
import { VariableText } from '../physics/VariableText';
import { InspectableItem } from '../InspectableItem';

interface TypographyShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const TypographyShowcase: React.FC<TypographyShowcaseProps> = ({ config }) => {
    const [weightPos, setWeightPos] = useState(0.5);
    const [slantPos, setSlantPos] = useState(0);
    return (
        <MatrixLayout
            title="Typography"
            description="The voice of your interface. Headings, body text, and code."
            variant="stack"
        >
            <div className="space-y-12">

                {/* Type Scale Section */}
                <div className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider opacity-60 border-b border-white/10 pb-2">Type Scale</h3>
                    <div className="space-y-6">
                        <InspectableItem component="NeoTypography" componentProps={{ variant: 'h1' }} childrenText="Heading 1 (Display)" config={config} label="Heading 1">
                            <NeoTypography config={config} variant="h1">Heading 1 (Display)</NeoTypography>
                        </InspectableItem>
                        <InspectableItem component="NeoTypography" componentProps={{ variant: 'h2' }} childrenText="Heading 2 (Section)" config={config} label="Heading 2">
                            <NeoTypography config={config} variant="h2">Heading 2 (Section)</NeoTypography>
                        </InspectableItem>
                        <InspectableItem component="NeoTypography" componentProps={{ variant: 'h3' }} childrenText="Heading 3 (Subsection)" config={config} label="Heading 3">
                            <NeoTypography config={config} variant="h3">Heading 3 (Subsection)</NeoTypography>
                        </InspectableItem>
                        <InspectableItem component="NeoTypography" componentProps={{ variant: 'h4' }} childrenText="Heading 4 (Title)" config={config} label="Heading 4">
                            <NeoTypography config={config} variant="h4">Heading 4 (Title)</NeoTypography>
                        </InspectableItem>
                        <InspectableItem component="NeoTypography" componentProps={{ variant: 'lead' }} childrenText="Lead paragraph..." config={config} label="Lead">
                            <NeoTypography config={config} variant="lead" className="max-w-3xl">
                                Lead paragraph. Used for introductions and high-level summaries. It creates interest and leads the reader into the content.
                            </NeoTypography>
                        </InspectableItem>
                        <InspectableItem component="NeoTypography" componentProps={{ variant: 'body' }} childrenText="Standard body text..." config={config} label="Body">
                            <NeoTypography config={config} variant="body" className="max-w-2xl">
                                Standard body text. This is the default size for paragraphs and long-form content.
                                It should be readable and have comfortable line height. Typography is not just about choosing fonts; it's about establishing hierarchy.
                            </NeoTypography>
                        </InspectableItem>
                        <div className="flex gap-8">
                            <InspectableItem component="NeoTypography" componentProps={{ variant: 'caption' }} childrenText="caption / microcopy" config={config} label="Caption">
                                <NeoTypography config={config} variant="caption">caption / microcopy</NeoTypography>
                            </InspectableItem>
                            <InspectableItem component="NeoTypography" componentProps={{ variant: 'code' }} childrenText="npm install @vibe/neo-ui" config={config} label="Code">
                                <NeoTypography config={config} variant="code">npm install @vibe/neo-ui</NeoTypography>
                            </InspectableItem>
                        </div>
                    </div>
                </div>

                {/* Alignment Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="space-y-2">
                        <h3 className="text-xs font-bold uppercase tracking-wider opacity-60">Left</h3>
                        <div className="p-6 border border-white/10 rounded-lg bg-white/5">
                            <InspectableItem component="NeoTypography" componentProps={{ variant: 'body', align: 'left' }} config={config} label="Left Aligned">
                                <NeoTypography config={config} variant="body" align="left">
                                    Left aligned text is the most readable for long content.
                                </NeoTypography>
                            </InspectableItem>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-xs font-bold uppercase tracking-wider opacity-60">Center</h3>
                        <div className="p-6 border border-white/10 rounded-lg bg-white/5">
                            <InspectableItem component="NeoTypography" componentProps={{ variant: 'body', align: 'center' }} config={config} label="Center Aligned">
                                <NeoTypography config={config} variant="body" align="center">
                                    Center alignment is great for headlines and quotes.
                                </NeoTypography>
                            </InspectableItem>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-xs font-bold uppercase tracking-wider opacity-60">Right</h3>
                        <div className="p-6 border border-white/10 rounded-lg bg-white/5">
                            <InspectableItem component="NeoTypography" componentProps={{ variant: 'body', align: 'right' }} config={config} label="Right Aligned">
                                <NeoTypography config={config} variant="body" align="right">
                                    Right alignment is often used for data and numbers.
                                </NeoTypography>
                            </InspectableItem>
                        </div>
                    </div>
                </div>

            </div>

            {/* Physics Lab */}
            <div className="col-span-full mt-12 pt-12 border-t border-white/10 w-full">
                <div className="flex flex-col lg:flex-row gap-12 items-start justify-center">
                    <div className="w-full lg:w-1/3 max-w-xs">
                        <div className="bg-slate-900/80 backdrop-blur-md rounded-xl border border-white/10 p-6 shadow-2xl">
                            <h4 className="flex items-center gap-2 text-neo-cyan font-black uppercase text-xs tracking-widest mb-6">
                                Typography Lab
                            </h4>
                            <XYPad
                                x={weightPos}
                                y={slantPos}
                                onChange={(x, y) => {
                                    setWeightPos(x);
                                    setSlantPos(y);
                                }}
                                label="Variable Axis Controller"
                            />
                            <p className="mt-4 text-xs text-slate-500 leading-relaxed">
                                The XY Pad controls the <strong>Weight</strong> (X-axis) and <strong>Slant</strong> (Y-axis) of the variable font in real-time.
                            </p>
                        </div>
                    </div>

                    <div className="w-full lg:w-2/3 min-h-[400px] bg-white/5 rounded-xl border border-white/10 flex flex-col items-center justify-center p-12 relative overflow-hidden">
                        <div className="absolute inset-0 bg-grid-white/[0.05]" />

                        <div className="relative z-10 text-center space-y-8">
                            <VariableText
                                text="Variable Typography"
                                weight={100 + (weightPos * 800)}
                                slant={slantPos * -10}
                                as="h1"
                                className="text-6xl md:text-8xl font-black text-white leading-tight"
                            />

                            <VariableText
                                text="Morphing the very fabric of the letters."
                                weight={100 + (weightPos * 800)}
                                slant={slantPos * -10}
                                as="p"
                                className="text-xl text-neo-pink"
                            />

                            <div className="opacity-50 mt-12">
                                <p className="text-xs font-mono text-white/50 bg-black/50 px-3 py-1 rounded inline-block">
                                    font-variation-settings: 'wght' {Math.round(100 + weightPos * 800)}, 'slnt' {Math.round(slantPos * -10)}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </MatrixLayout>
    );
};
