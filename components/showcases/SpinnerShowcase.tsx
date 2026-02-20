import React from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { Loader2, Loader, RefreshCw, RefreshCcw } from 'lucide-react';
import { InspectableItem } from '../InspectableItem';

interface Props {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const SpinnerShowcase: React.FC<Props> = ({ config }) => {
    return (
        <MatrixLayout
            title="Spinners"
            description="Indeterminate loading states with varying sizes and colors."
            variant="grid"
            className="grid-cols-2 md:grid-cols-4"
        >
            <InspectableItem component="Spinner" componentProps={{ variant: 'default', size: 20 }} config={config} label="Default Spinner">
                <div className="flex flex-col items-center gap-4 p-8 border border-white/10 rounded-xl bg-white/5">
                    <Loader2 className="animate-spin text-white/50" size={20} />
                    <span className="text-xs text-white/50 font-mono">Default</span>
                </div>
            </InspectableItem>

            <InspectableItem component="Spinner" componentProps={{ variant: 'blue', size: 24 }} config={config} label="Blue Spinner">
                <div className="flex flex-col items-center gap-4 p-8 border border-white/10 rounded-xl bg-white/5">
                    <Loader className="animate-spin text-blue-500" size={24} />
                    <span className="text-xs text-blue-500 font-mono">Blue</span>
                </div>
            </InspectableItem>

            <InspectableItem component="Spinner" componentProps={{ variant: 'pink', size: 28 }} config={config} label="Pink Spinner">
                <div className="flex flex-col items-center gap-4 p-8 border border-white/10 rounded-xl bg-white/5">
                    <RefreshCw className="animate-spin text-neo-pink" size={28} />
                    <span className="text-xs text-neo-pink font-mono">Pink</span>
                </div>
            </InspectableItem>

            <InspectableItem component="Spinner" componentProps={{ variant: 'cyan', size: 32 }} config={config} label="Cyan Spinner">
                <div className="flex flex-col items-center gap-4 p-8 border border-white/10 rounded-xl bg-white/5">
                    <RefreshCcw className="animate-spin text-neo-cyan" size={32} />
                    <span className="text-xs text-neo-cyan font-mono">Cyan</span>
                </div>
            </InspectableItem>

            {/* Sizes */}
            <div className="col-span-full pt-8 mt-8 border-t border-white/10">
                <h3 className="text-sm font-bold uppercase tracking-wider opacity-60 mb-8 text-center">Sizes</h3>
                <div className="flex flex-wrap gap-12 items-center justify-center">
                    <InspectableItem component="Spinner" componentProps={{ size: 16 }} config={config} label="XS Spinner">
                        <Loader2 className="animate-spin text-white/70" size={16} />
                    </InspectableItem>
                    <InspectableItem component="Spinner" componentProps={{ size: 24 }} config={config} label="SM Spinner">
                        <Loader2 className="animate-spin text-white/70" size={24} />
                    </InspectableItem>
                    <InspectableItem component="Spinner" componentProps={{ size: 32 }} config={config} label="MD Spinner">
                        <Loader2 className="animate-spin text-white/70" size={32} />
                    </InspectableItem>
                    <InspectableItem component="Spinner" componentProps={{ size: 48 }} config={config} label="LG Spinner">
                        <Loader2 className="animate-spin text-white/70" size={48} />
                    </InspectableItem>
                </div>
            </div>

        </MatrixLayout>
    );
};
