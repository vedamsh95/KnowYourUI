import React from 'react';
import { TextureConfig } from '../../../types';
import { NeoDivider } from '../../NeoComponents';
import { NanoWrapper } from './NanoWrapper';

interface NanoProps {
    config: TextureConfig;
}

export const NanoDivider: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="w-full px-4 flex flex-col gap-4 group-hover/nano:gap-6 transition-all duration-500">
                <NeoDivider config={config} />
                <NeoDivider config={config}>OR</NeoDivider>
                <div className="flex justify-center h-8">
                    <NeoDivider config={config} orientation="vertical" />
                </div>
            </div>
        </NanoWrapper>
    );
};
