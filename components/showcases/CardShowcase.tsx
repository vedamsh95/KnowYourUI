import React from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoCard } from '../NeoComponents';
import { InspectableItem } from '../InspectableItem';

interface CardShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const CardShowcase: React.FC<CardShowcaseProps> = ({ config }) => {
    return (
        <MatrixLayout
            title="Cards"
            description="Container components with various styles and interaction states."
            variant="grid"
            className="grid-cols-1 md:grid-cols-3"
        >
            <InspectableItem component="NeoCard" componentProps={{ variant: 'primary' }} config={config} label="Primary Card">
                <NeoCard config={config} variant="primary" className="p-8 h-64 flex flex-col justify-between">
                    <div>
                        <h3 className="text-xl font-bold mb-2">Primary Card</h3>
                        <p className="opacity-70">Standard background surface with subtle border.</p>
                    </div>
                    <button className="text-sm font-bold uppercase tracking-wider">Action</button>
                </NeoCard>
            </InspectableItem>

            <InspectableItem component="NeoCard" componentProps={{ variant: 'secondary' }} config={config} label="Secondary Card">
                <NeoCard config={config} variant="secondary" className="p-8 h-64 flex flex-col justify-between">
                    <div>
                        <h3 className="text-xl font-bold mb-2">Secondary Card</h3>
                        <p className="opacity-70">Alternative background for visual hierarchy.</p>
                    </div>
                </NeoCard>
            </InspectableItem>

            <InspectableItem component="NeoCard" componentProps={{ variant: 'surface' }} config={config} label="Surface Card">
                <NeoCard config={config} variant="surface" className="p-8 h-64 flex flex-col justify-between">
                    <div>
                        <h3 className="text-xl font-bold mb-2">Surface Card</h3>
                        <p className="opacity-70">Blends with the background, useful for grouping.</p>
                    </div>
                </NeoCard>
            </InspectableItem>

            <InspectableItem component="NeoCard" componentProps={{ variant: 'glass' }} config={config} label="Glass Card">
                <NeoCard config={config} variant="glass" className="p-8 h-64 flex flex-col justify-between">
                    <div>
                        <h3 className="text-xl font-bold mb-2">Glass Card</h3>
                        <p className="opacity-70">Backdrop blur effect for modern aesthetic.</p>
                    </div>
                </NeoCard>
            </InspectableItem>

            <InspectableItem component="NeoCard" componentProps={{ variant: 'outline' }} config={config} label="Outline Card">
                <NeoCard config={config} variant="outline" className="p-8 h-64 flex flex-col justify-between">
                    <div>
                        <h3 className="text-xl font-bold mb-2">Outline Card</h3>
                        <p className="opacity-70">Minimalist border-only style.</p>
                    </div>
                </NeoCard>
            </InspectableItem>

            <InspectableItem component="NeoCard" componentProps={{ variant: 'primary' }} childrenText="Interactive content" config={config} label="Interactive Card">
                <NeoCard config={config} variant="primary" onClick={() => { }} className="p-8 h-64 flex flex-col justify-center items-center cursor-pointer hover:scale-105 transition-transform text-center group">
                    <span className="material-symbols-outlined text-4xl mb-4 group-hover:text-blue-500 transition-colors">touch_app</span>
                    <h3 className="font-bold">Interactive Card</h3>
                    <p className="text-sm opacity-60 mt-2">Click to trigger action</p>
                </NeoCard>
            </InspectableItem>

        </MatrixLayout>
    );
};
