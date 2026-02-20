import React from 'react';
import { TextureConfig } from '../../../types';
import { NeoDropdown, NeoButton } from '../../NeoComponents';
import { NanoWrapper } from './NanoWrapper';
import { Settings, User, LogOut } from 'lucide-react';

interface NanoProps {
    config: TextureConfig;
}

export const NanoDropdown: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="h-32 flex items-center justify-center">
                {/* Fixed height container to allow dropdown to open without clipping if wrapper allows */}
                <NeoDropdown
                    config={config}
                    label="Menu"
                    items={[
                        { label: 'Profile', icon: <User size={14} /> },
                        { label: 'Settings', icon: <Settings size={14} /> },
                        { label: 'Logout', icon: <LogOut size={14} />, danger: true, separator: true }
                    ]}
                />
            </div>
        </NanoWrapper>
    );
};
