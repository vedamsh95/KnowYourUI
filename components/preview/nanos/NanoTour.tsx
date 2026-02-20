import React from 'react';
import { TextureConfig } from '../../../types';
import { NanoWrapper } from './NanoWrapper';

interface NanoProps {
    config: TextureConfig;
}

export const NanoTour: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="relative w-full h-full flex items-center justify-center">
                <div className="w-8 h-8 rounded bg-gray-200 ring-2 ring-blue-400 ring-offset-2"></div>

                <div className="absolute top-1/2 left-full ml-2 w-24 bg-slate-800 text-white p-2 rounded text-[8px] animate-bounce-x">
                    <div className="font-bold mb-1">Step 1</div>
                    <div className="opacity-80">Click here</div>
                    <div className="absolute top-1/2 -left-1 w-2 h-2 bg-slate-800 transform -translate-y-1/2 rotate-45"></div>
                </div>
            </div>
        </NanoWrapper>
    );
};
