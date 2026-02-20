import React from 'react';
import { TextureConfig } from '../../../types';
import { NanoWrapper } from './NanoWrapper';
import { UploadCloud } from 'lucide-react';

interface NanoProps {
    config: TextureConfig;
}

export const NanoFileUpload: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="w-full px-4">
                <div className="w-full border-2 border-dashed border-gray-200 rounded-lg p-4 flex flex-col items-center justify-center text-gray-400 group-hover/nano:border-blue-300 group-hover/nano:bg-blue-50 transition-colors">
                    <UploadCloud size={24} className="mb-1" />
                    <div className="h-1 w-12 bg-gray-200 rounded"></div>
                </div>
            </div>
        </NanoWrapper>
    );
};
