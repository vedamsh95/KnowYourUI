import React from 'react';
import { TextureConfig } from '../../../types';
import { NanoWrapper } from './NanoWrapper';

interface NanoProps {
    config: TextureConfig;
}

export const NanoKanban: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="flex gap-2 w-full h-full px-2 items-start overflow-hidden">
                {[1, 2, 3].map((col) => (
                    <div key={col} className="w-1/3 bg-gray-50 rounded-lg p-1.5 flex flex-col gap-1.5 h-3/4">
                        <div className="w-1/2 h-1.5 bg-gray-200 rounded mb-0.5"></div>
                        <div className="w-full h-8 bg-white shadow-sm rounded border border-gray-100 p-1">
                            <div className="w-full h-1 bg-red-200 rounded-full mb-1"></div>
                            <div className="w-2/3 h-1 bg-gray-100 rounded"></div>
                        </div>
                        <div className="w-full h-6 bg-white shadow-sm rounded border border-gray-100 opacity-50"></div>
                    </div>
                ))}
            </div>
        </NanoWrapper>
    );
};
