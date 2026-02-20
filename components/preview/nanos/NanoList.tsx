import React from 'react';
import { TextureConfig } from '../../../types';
import { NeoList } from '../../NeoComponents';
import { NanoWrapper } from './NanoWrapper';

interface NanoProps {
    config: TextureConfig;
}

export const NanoList: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="w-48 bg-white/50 rounded-lg overflow-hidden group-hover/nano:shadow-lg transition-all">
                <NeoList
                    config={config}
                    items={[
                        { id: 1, title: 'Item One', subtitle: 'Details' },
                        { id: 2, title: 'Item Two', subtitle: 'More info' },
                        { id: 3, title: 'Item Three', subtitle: 'Etc.' },
                    ]}
                    density="compact"
                    variant="action"
                />
            </div>
        </NanoWrapper>
    );
};
