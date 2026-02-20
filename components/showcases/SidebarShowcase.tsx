import React from 'react';
import { TextureConfig } from '../../types';
import { ShowcaseLayout } from './ShowcaseLayout';
import { NeoSidebar } from '../NeoComponents';
import { Sidebar } from 'lucide-react';
import { BUTTON_HANDOFF } from '../../data/handoff';
import { InspectableItem } from '../InspectableItem';

interface SidebarShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const SidebarShowcase: React.FC<SidebarShowcaseProps> = ({ config, isInspectorMode, onBack }) => {
    return (
        <ShowcaseLayout
            title="Sidebar"
            description="Collapsible navigation drawer."
            config={config}
            isInspectorMode={isInspectorMode}
            handoff={BUTTON_HANDOFF}
            onBack={onBack}
            controls={[
                {
                    type: 'toggle',
                    key: 'sidebarCollapsed',
                    label: 'Collapsed',
                }
            ]}
            tabs={[
                { id: 'interactive', label: 'Interactive', icon: Sidebar },
            ]}
        >
            {(activeTab, localConfig) => (
                <div className="h-[500px] w-full border-2 border-dashed border-current/20 rounded-xl overflow-hidden flex relative">
                    <InspectableItem component="NeoSidebar" componentProps={{ collapsed: localConfig.sidebarCollapsed }} config={config} label="Sidebar">
                        <NeoSidebar
                            config={localConfig}
                            className="border-r border-current/10"
                            collapsed={localConfig.sidebarCollapsed}
                        />
                    </InspectableItem>
                    <div className="flex-1 p-8 bg-black/5">
                        <h2 className="text-2xl font-bold opacity-30">Main Content Area</h2>
                    </div>
                </div>
            )}
        </ShowcaseLayout>
    );
};
