import React from 'react';
import { TextureConfig } from '../../../types';
import { NanoWrapper } from './NanoWrapper';

interface NanoProps {
    config: TextureConfig;
}

export const NanoChart: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="flex items-end justify-center gap-1 w-full h-16 px-4 pb-2">
                {[40, 70, 50, 90, 60, 80].map((h, i) => (
                    <div
                        key={i}
                        className="w-2 bg-blue-500 rounded-t-sm transition-all duration-300 group-hover/nano:opacity-80"
                        style={{ height: `${h}%`, opacity: 0.5 + (i * 0.1) }}
                    />
                ))}
            </div>
        </NanoWrapper>
    );
};
