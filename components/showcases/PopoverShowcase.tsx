import React from 'react';
import { TextureConfig } from '../../types';
import { ShowcaseLayout } from './ShowcaseLayout';
import { NeoPopover, NeoButton } from '../NeoComponents';
import { ComponentWrapper } from '../ComponentWrapper';
import { MessageSquare } from 'lucide-react';
import { BUTTON_HANDOFF } from '../../data/handoff';
import { InspectableItem } from '../InspectableItem';

interface PopoverShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const PopoverShowcase: React.FC<PopoverShowcaseProps> = ({ config, isInspectorMode, onBack }) => {
    return (
        <ShowcaseLayout
            title="Popovers"
            description="Rich content overlays triggered by click."
            config={config}
            isInspectorMode={isInspectorMode}
            handoff={BUTTON_HANDOFF}
            onBack={onBack}
            controls={[]}
            tabs={[
                { id: 'interactive', label: 'Interactive', icon: MessageSquare },
            ]}
        >
            {(activeTab, localConfig) => (
                <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="p-24 border-2 border-dashed border-current/20 rounded-xl flex justify-center">
                        <InspectableItem component="NeoPopover" componentProps={{}} config={config} label="Popover">
                            <NeoPopover
                                config={localConfig}
                                trigger={<NeoButton config={localConfig}>Click Me</NeoButton>}
                                content={
                                    <div className="space-y-3 p-2 w-64">
                                        <h4 className="font-bold border-b border-current/10 pb-2">Popover Title</h4>
                                        <p className="text-sm opacity-70">
                                            Popovers are great for displaying forms, complex details, or extra actions that don't fit in a tooltip.
                                        </p>
                                        <NeoButton config={localConfig} size="s" className="w-full">Action</NeoButton>
                                    </div>
                                }
                            />
                        </InspectableItem>
                    </div>
                </div>
            )}
        </ShowcaseLayout>
    );
};
