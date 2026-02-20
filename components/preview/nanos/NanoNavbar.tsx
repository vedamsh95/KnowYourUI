import React from 'react';
import { TextureConfig } from '../../../types';
import { NeoNavbar } from '../../NeoComponents';
import { NanoWrapper } from './NanoWrapper';
import { Rocket } from 'lucide-react';

interface NanoProps {
    config: TextureConfig;
}

export const NanoNavbar: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="w-full h-full bg-gray-50 flex flex-col overflow-hidden relative group/nano">
                {/* Mini Browser Header */}
                <div className="h-4 bg-gray-200 flex items-center px-2 gap-1">
                    <div className="w-2 h-2 rounded-full bg-red-400"></div>
                    <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                    <div className="w-2 h-2 rounded-full bg-green-400"></div>
                </div>

                {/* Navbar Component */}
                <div className="transform origin-top transition-transform duration-300">
                    <NeoNavbar
                        config={config}
                        variant="sticky"
                        logo={<Rocket size={16} color={config.colors.primary} />}
                        menuItems={[
                            { label: 'Home', href: '#' },
                            { label: 'About', href: '#' },
                            { label: 'Contact', href: '#' }
                        ]}
                        className="py-2 px-3"
                        style={{ fontSize: '10px' }}
                    />
                </div>

                {/* Dummy Content */}
                <div className="p-4 space-y-2 opacity-30">
                    <div className="h-2 w-2/3 bg-gray-300 rounded"></div>
                    <div className="h-2 w-full bg-gray-300 rounded"></div>
                    <div className="h-2 w-1/2 bg-gray-300 rounded"></div>
                </div>
            </div>
        </NanoWrapper>
    );
};
