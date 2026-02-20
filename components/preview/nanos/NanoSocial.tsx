import React from 'react';
import { TextureConfig } from '../../../types';
import { NanoWrapper } from './NanoWrapper';
import { Share2, Star } from 'lucide-react';

interface NanoProps {
    config: TextureConfig;
}

export const NanoSocial: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="flex flex-col gap-3 items-center">
                {/* Share */}
                <div className="flex gap-2">
                    <div className="p-1.5 bg-blue-50 rounded-full text-blue-500"><Share2 size={12} /></div>
                    <div className="w-4 h-4 rounded-full bg-blue-600"></div>
                    <div className="w-4 h-4 rounded-full bg-sky-400"></div>
                </div>
                {/* Rating */}
                <div className="flex gap-0.5 text-yellow-400">
                    <Star size={10} fill="currentColor" />
                    <Star size={10} fill="currentColor" />
                    <Star size={10} fill="currentColor" />
                    <Star size={10} fill="currentColor" />
                    <Star size={10} className="text-gray-200" />
                </div>
            </div>
        </NanoWrapper>
    );
};
