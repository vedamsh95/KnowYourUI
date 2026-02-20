import React from 'react';
import { TextureConfig } from '../../../types';
import { NanoWrapper } from './NanoWrapper';
import { Calendar } from 'lucide-react';

interface NanoProps {
    config: TextureConfig;
}

export const NanoDatePicker: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="w-full flex items-center justify-center">
                <div className="border rounded-lg p-2 shadow-sm bg-white flex items-center gap-2 text-xs text-gray-500">
                    <Calendar size={12} />
                    <span>Pick a date</span>
                </div>
                {/* Mini Calendar Popup */}
                <div className="absolute top-10 bg-white border rounded shadow-xl p-2 opacity-0 scale-90 group-hover/nano:opacity-100 group-hover/nano:scale-100 transition-all duration-300">
                    <div className="grid grid-cols-7 gap-1">
                        {Array.from({ length: 14 }).map((_, i) => (
                            <div key={i} className={`w-3 h-3 rounded-full ${i === 7 ? 'bg-blue-500' : 'bg-gray-100'}`}></div>
                        ))}
                    </div>
                </div>
            </div>
        </NanoWrapper>
    );
};
