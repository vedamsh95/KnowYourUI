import React from 'react';
import { TextureConfig } from '../../../types';
import { NanoWrapper } from './NanoWrapper';

interface NanoProps {
    config: TextureConfig;
}

export const NanoCommand: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="w-3/4 bg-white border shadow-md rounded-md p-2 flex flex-col gap-2 transform -translate-y-1">
                <div className="w-full h-4 bg-gray-50 border rounded px-1 flex items-center">
                    <span className="w-0.5 h-2 bg-blue-500 animate-pulse"></span>
                </div>
                <div className="space-y-1">
                    <div className="h-3 w-full bg-blue-50 rounded flex items-center px-1 gap-1">
                        <div className="w-2 h-2 rounded bg-blue-200"></div>
                    </div>
                    <div className="h-3 w-full hover:bg-gray-50 rounded flex items-center px-1 gap-1">
                        <div className="w-2 h-2 rounded bg-gray-200"></div>
                    </div>
                </div>
            </div>
        </NanoWrapper>
    );
};
