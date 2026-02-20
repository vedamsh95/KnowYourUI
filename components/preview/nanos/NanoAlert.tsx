import React from 'react';
import { TextureConfig } from '../../../types';
import { NeoAlert } from '../../NeoComponents';
import { NanoWrapper } from './NanoWrapper';

interface NanoProps {
    config: TextureConfig;
}

export const NanoAlert: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="w-full flex flex-col gap-2 p-2 group-hover/nano:gap-3 transition-all duration-300">
                <NeoAlert config={config} variant="info" title="Info">
                    New version available.
                </NeoAlert>
                <div className="scale-90 opacity-60">
                    <NeoAlert config={config} variant="error">
                        Connection lost.
                    </NeoAlert>
                </div>
            </div>
        </NanoWrapper>
    );
};
