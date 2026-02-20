import React from 'react';
import { TextureConfig } from '../../../types';
import { NanoWrapper } from './NanoWrapper';
import { Loader2 } from 'lucide-react';

interface NanoProps {
    config: TextureConfig;
}

export const NanoSpinner: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="flex gap-4 items-center">
                <Loader2 size={32} className="animate-spin text-blue-500" />
                <div className="flex gap-1 items-end h-4">
                    <div className="w-1 h-4 bg-gray-400 animate-bounce delay-0"></div>
                    <div className="w-1 h-4 bg-gray-400 animate-bounce delay-100"></div>
                    <div className="w-1 h-4 bg-gray-400 animate-bounce delay-200"></div>
                </div>
            </div>
        </NanoWrapper>
    );
};
