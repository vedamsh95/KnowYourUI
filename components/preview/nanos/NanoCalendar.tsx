import React from 'react';
import { TextureConfig } from '../../../types';
import { NanoWrapper } from './NanoWrapper';

interface NanoProps {
    config: TextureConfig;
}

export const NanoCalendar: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="p-2 w-full max-w-[140px]">
                <div className="flex justify-between mb-2">
                    <div className="w-8 h-2 bg-gray-300 rounded"></div>
                    <div className="flex gap-0.5">
                        <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
                        <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
                    </div>
                </div>
                <div className="grid grid-cols-7 gap-1 text-[4px]">
                    {Array.from({ length: 31 }).map((_, i) => (
                        <div
                            key={i}
                            className={`
                                aspect-square rounded-sm
                                ${i === 14 ? 'bg-blue-500 text-white' : 'bg-gray-50 text-gray-300'}
                                flex items-center justify-center
                            `}
                        >
                            {i + 1}
                        </div>
                    ))}
                </div>
            </div>
        </NanoWrapper>
    );
};
