import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { ShowcaseLayout } from './ShowcaseLayout';
import { NeoSearch } from '../NeoComponents';
import { ComponentWrapper } from '../ComponentWrapper';
import { Search } from 'lucide-react';
import { SEARCH_HANDOFF } from '../../data/handoff';
import { InspectableItem } from '../InspectableItem';

interface Props {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const SearchShowcase: React.FC<Props> = ({ config, isInspectorMode, onBack }) => {
    return (
        <ShowcaseLayout
            title="Search"
            description="Input with debounce and suggestions."
            config={config}
            isInspectorMode={isInspectorMode}
            handoff={SEARCH_HANDOFF}
            onBack={onBack}
            controls={[]}
            tabs={[{ id: 'default', label: 'Preview', icon: Search }]}
        >
            {(_, localConfig) => (
                <div className="max-w-md mx-auto p-12">
                    <InspectableItem component="NeoSearch" componentProps={{ placeholder: 'Search...' }} config={config} label="Search Input">
                        <NeoSearch config={localConfig} placeholder="Search..." onSearch={(q) => console.log(q)} />
                    </InspectableItem>
                </div>
            )}
        </ShowcaseLayout>
    );
};
