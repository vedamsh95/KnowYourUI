import React from 'react';
import { TextureConfig } from '../../types';
import { ShowcaseLayout } from './ShowcaseLayout';
import { NeoDropdown, NeoButton } from '../NeoComponents';
import { ComponentWrapper } from '../ComponentWrapper';
import { ChevronDown, MoreVertical, Edit, Trash, Share } from 'lucide-react';
import { BUTTON_HANDOFF } from '../../data/handoff';
import { InspectableItem } from '../InspectableItem';

interface DropdownShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const DropdownShowcase: React.FC<DropdownShowcaseProps> = ({ config, isInspectorMode, onBack }) => {

    const ITEMS = [
        { label: 'Edit Profile', icon: <Edit size={14} /> },
        { label: 'Share', icon: <Share size={14} /> },
        { label: 'Separator', separator: true },
        { label: 'Delete', icon: <Trash size={14} />, danger: true },
    ];

    return (
        <ShowcaseLayout
            title="Dropdown Menu"
            description="Toggleable menu for actions."
            config={config}
            isInspectorMode={isInspectorMode}
            handoff={BUTTON_HANDOFF}
            onBack={onBack}
            controls={[]}
            tabs={[
                { id: 'triggers', label: 'Triggers', icon: ChevronDown },
            ]}
        >
            {(activeTab, localConfig) => (
                <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="p-24 border-2 border-dashed border-current/20 rounded-xl flex justify-center gap-12">

                        <div className="text-center space-y-2">
                            <InspectableItem component="NeoDropdown" componentProps={{ label: 'Actions' }} config={config} label="Standard Dropdown">
                                <NeoDropdown config={localConfig} label="Actions" items={ITEMS} />
                            </InspectableItem>
                            <p className="text-xs opacity-50">Standard Button</p>
                        </div>

                        <div className="text-center space-y-2">
                            <InspectableItem component="NeoDropdown" componentProps={{}} config={config} label="Icon Dropdown">
                                <NeoDropdown
                                    config={localConfig}
                                    items={ITEMS}
                                    trigger={
                                        <button className="p-2 hover:bg-black/5 rounded-full"><MoreVertical size={20} /></button>
                                    }
                                />
                            </InspectableItem>
                            <p className="text-xs opacity-50">Icon Trigger</p>
                        </div>

                    </div>
                </div>
            )}
        </ShowcaseLayout>
    );
};
