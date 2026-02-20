import React from 'react';
import { TextureConfig } from '../../../types';
import { NeoEmptyState } from '../../NeoComponents';
import { NanoWrapper } from './NanoWrapper';
import { FolderOpen } from 'lucide-react';

interface NanoProps {
    config: TextureConfig;
}

export const NanoEmptyState: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="transform scale-75">
                <NeoEmptyState
                    config={config}
                    title="No Data"
                    icon={<FolderOpen size={24} />}
                />
            </div>
        </NanoWrapper>
    );
};
