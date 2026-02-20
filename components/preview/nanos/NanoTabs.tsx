import React, { useState } from 'react';
import { TextureConfig } from '../../../types';
import { NeoTabs } from '../../NeoComponents';
import { NanoWrapper } from './NanoWrapper';

interface NanoProps {
    config: TextureConfig;
}

export const NanoTabs: React.FC<NanoProps> = ({ config }) => {
    const [tab, setTab] = useState('a');

    return (
        <NanoWrapper config={config}>
            <div className="w-full px-4 transform transition-transform group-hover/nano:scale-105">
                <NeoTabs
                    config={config}
                    value={tab}
                    onChange={setTab}
                    variant="underline"
                    items={[
                        { value: 'a', label: 'Account', content: <div className="h-12 bg-gray-100 rounded mt-2"></div> },
                        { value: 'p', label: 'Profile', content: <div className="h-12 bg-gray-50 rounded mt-2 border border-dashed border-gray-300"></div> },
                        { value: 'b', label: 'Billing', content: <div className="h-12 bg-blue-50 rounded mt-2"></div> },
                    ]}
                />
            </div>
        </NanoWrapper>
    );
};
