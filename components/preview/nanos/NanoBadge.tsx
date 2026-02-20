import React from 'react';
import { TextureConfig } from '../../../types';
import { NeoBadge } from '../../NeoComponents';
import { NanoWrapper } from './NanoWrapper';

interface NanoProps {
    config: TextureConfig;
}

export const NanoBadge: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="flex flex-col gap-2 items-center">
                <div className="animate-pulse">
                    <NeoBadge config={config} variant="brand" status="solid">
                        New
                    </NeoBadge>
                </div>
                <div className="flex gap-2">
                    <NeoBadge config={config} variant="success" status="soft" shape="pill">
                        +24%
                    </NeoBadge>
                    <NeoBadge config={config} variant="warning" status="outline" shape="square">
                        Beta
                    </NeoBadge>
                </div>
            </div>
        </NanoWrapper>
    );
};
