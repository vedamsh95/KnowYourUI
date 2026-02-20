import React from 'react';
import { TextureConfig } from '../../../types';
import { NeoBreadcrumbs } from '../../NeoComponents';
import { NanoWrapper } from './NanoWrapper';
import { Home, Folder } from 'lucide-react';

interface NanoProps {
    config: TextureConfig;
}

export const NanoBreadcrumbs: React.FC<NanoProps> = ({ config }) => {
    return (
        <NanoWrapper config={config}>
            <div className="group-hover/nano:-translate-y-1 transition-transform duration-300">
                <NeoBreadcrumbs
                    config={config}
                    items={[
                        { label: 'Home', icon: <Home size={12} /> },
                        { label: 'Library', icon: <Folder size={12} /> },
                        { label: 'Component', href: '#' },
                    ]}
                />
            </div>
        </NanoWrapper>
    );
};
