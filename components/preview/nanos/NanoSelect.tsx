import React from 'react';
import { TextureConfig } from '../../../types';
import { NanoWrapper } from './NanoWrapper';
import { ChevronDown } from 'lucide-react';

interface NanoProps {
    config: TextureConfig;
}

export const NanoSelect: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="w-full px-4 group/select">
                <div className="w-full border rounded p-2 flex justify-between items-center bg-white shadow-sm relative z-10">
                    <span className="text-xs text-gray-500">Select...</span>
                    <ChevronDown size={12} className="text-gray-400" />
                </div>
                {/* Dropdown simulation */}
                <div className="absolute top-10 left-4 right-4 bg-white border rounded shadow-lg opacity-0 -translate-y-2 group-hover/select:opacity-100 group-hover/select:translate-y-0 transition-all duration-300 z-0">
                    <div className="p-1 space-y-1">
                        <div className="h-4 bg-gray-50 rounded hover:bg-blue-50"></div>
                        <div className="h-4 bg-gray-50 rounded hover:bg-blue-50"></div>
                    </div>
                </div>
            </div>
        </NanoWrapper>
    );
};
