import React from 'react';
import { TextureConfig } from '../../../types';
import { NanoWrapper } from './NanoWrapper';
import { Star } from 'lucide-react';

interface NanoProps {
    config: TextureConfig;
}

export const NanoRating: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="flex gap-1 justify-center items-center h-full">
                {[1, 2, 3, 4, 5].map(i => (
                    <Star
                        key={i}
                        size={12}
                        className={`${i <= 4 ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'} group-hover/nano:scale-125 transition-transform delay-${i * 50}`}
                    />
                ))}
            </div>
        </NanoWrapper>
    );
};
