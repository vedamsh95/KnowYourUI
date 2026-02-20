import React, { useState } from 'react';
import { TextureConfig } from '../../../types';
import { NeoSearch } from '../../NeoComponents';
import { NanoWrapper } from './NanoWrapper';

interface NanoProps {
    config: TextureConfig;
}

export const NanoSearch: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="group-hover/nano:scale-110 transition-transform duration-300">
                <NeoSearch config={config} width="w-48" placeholder="Find..." />
            </div>
        </NanoWrapper>
    );
};
