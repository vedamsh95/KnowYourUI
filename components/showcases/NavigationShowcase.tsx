import React from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoButton, NeoCard } from '../NeoComponents';
import { Home, User, Settings, Menu } from 'lucide-react';
import { InspectableItem } from '../InspectableItem';

interface NavigationShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const NavigationShowcase: React.FC<NavigationShowcaseProps> = ({ config }) => {
    return (
        <MatrixLayout
            title="Navigation"
            description="Navbars, Tabs, and Breadcrumbs"
            variant="stack"
        >
            {/* Horizontal Navbar Mockup */}
            <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider opacity-60">Horizontal Navbar</h3>
                <InspectableItem component="NeoCard" componentProps={{ variant: 'surface' }} config={config} label="Navbar">
                    <NeoCard config={config} variant="surface" className="w-full p-2 flex items-center justify-between">
                        <div className="font-bold px-4">Brand</div>
                        <div className="flex gap-2">
                            <NeoButton config={config} variant="ghost" size="s">Home</NeoButton>
                            <NeoButton config={config} variant="ghost" size="s">About</NeoButton>
                            <NeoButton config={config} variant="primary" size="s">Login</NeoButton>
                        </div>
                    </NeoCard>
                </InspectableItem>
            </div>

            {/* Tabs Example */}
            <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider opacity-60">Tabs</h3>
                <InspectableItem component="Tabs" componentProps={{}} config={config} label="Tabs Navigation">
                    <div className="w-full flex border-b border-white/10">
                        <button className="px-6 py-3 border-b-2 font-bold transition-colors" style={{ color: config.colors.primary, borderColor: config.colors.primary }}>Active Tab</button>
                        <button className="px-6 py-3 border-b-2 border-transparent opacity-60 hover:opacity-100 transition-colors">Inactive</button>
                        <button className="px-6 py-3 border-b-2 border-transparent opacity-60 hover:opacity-100 transition-colors">Settings</button>
                    </div>
                </InspectableItem>
            </div>

            {/* Breadcrumbs Example */}
            <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider opacity-60">Breadcrumbs</h3>
                <InspectableItem component="Breadcrumbs" componentProps={{}} config={config} label="Breadcrumbs">
                    <div className="w-full flex items-center gap-2 opacity-70 text-sm">
                        <Home size={14} />
                        <span>/</span>
                        <span className="hover:underline cursor-pointer">Products</span>
                        <span>/</span>
                        <span className="font-bold" style={{ color: config.colors.primary }}>Electronics</span>
                    </div>
                </InspectableItem>
            </div>

        </MatrixLayout>
    );
};
