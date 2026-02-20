import React from 'react';
import { TextureConfig } from '../../../types';
import { NanoWrapper } from './NanoWrapper';
import { ArrowUpRight } from 'lucide-react';

interface NanoProps {
    config: TextureConfig;
}

export const NanoStats: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="flex flex-col gap-2 p-2 w-full">
                <div className="text-[10px] uppercase text-gray-400 font-bold">Revenue</div>
                <div className="text-xl font-black text-gray-800">$42k</div>
                <div className="flex items-center text-[10px] text-green-500 font-bold bg-green-50 w-fit px-1 rounded">
                    <ArrowUpRight size={10} /> 12%
                </div>
            </div>
        </NanoWrapper>
    );
};
