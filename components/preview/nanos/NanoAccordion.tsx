import React from 'react';
import { TextureConfig } from '../../../types';
import { NeoAccordion } from '../../NeoComponents';
import { NanoWrapper } from './NanoWrapper';

interface NanoProps {
    config: TextureConfig;
}

export const NanoAccordion: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="w-full px-4 transform scale-90">
                <NeoAccordion
                    config={config}
                    items={[
                        { id: '1', title: 'Why Neo?', content: 'Because it is cool.' },
                        { id: '2', title: 'Start?', content: 'Clone it now.' },
                    ]}
                />
            </div>
        </NanoWrapper>
    );
};
