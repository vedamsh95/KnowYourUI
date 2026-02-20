import React, { useState, useEffect } from 'react';
import { TextureConfig } from '../../../types';
import { NeoTypography } from '../NeoTypography';
import { NanoWrapper } from './NanoWrapper';

interface NanoProps {
    config: TextureConfig;
}

export const NanoTypography: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="flex flex-col gap-1 items-start select-none">
                <div className="transform transition-all duration-300 group-hover/nano:translate-x-2">
                    <NeoTypography config={config} variant="h3">Headings</NeoTypography>
                </div>
                <div className="transform transition-all duration-500 delay-75 group-hover/nano:translate-x-4 opacity-60">
                    <NeoTypography config={config} variant="body">Body text</NeoTypography>
                </div>
                <div className="transform transition-all duration-700 delay-100 group-hover/nano:translate-x-6 opacity-40">
                    <NeoTypography config={config} variant="caption">Small details</NeoTypography>
                </div>
            </div>
        </NanoWrapper>
    );
};
