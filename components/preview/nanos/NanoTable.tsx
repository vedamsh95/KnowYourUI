import React from 'react';
import { TextureConfig } from '../../../types';
import { NanoWrapper } from './NanoWrapper';

interface NanoProps {
    config: TextureConfig;
}

export const NanoTable: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="w-full flex flex-col gap-1 p-2 opacity-80 scale-90">
                {/* Header */}
                <div className="flex gap-2 border-b pb-1">
                    <div className="w-1/3 h-2 bg-gray-300 rounded"></div>
                    <div className="w-1/3 h-2 bg-gray-300 rounded"></div>
                    <div className="w-1/3 h-2 bg-gray-300 rounded"></div>
                </div>
                {/* Rows */}
                {[1, 2, 3].map(i => (
                    <div key={i} className="flex gap-2 py-1 items-center border-b border-dashed border-gray-100 last:border-0 group-hover/nano:bg-gray-50 transition-colors">
                        <div className="w-1/3 h-1.5 bg-gray-200 rounded"></div>
                        <div className="w-1/3 h-1.5 bg-gray-200 rounded"></div>
                        <div className="w-1/3 h-1.5 bg-blue-100 text-blue-500 rounded text-[6px]">Tags</div>
                    </div>
                ))}
            </div>
        </NanoWrapper>
    );
};
