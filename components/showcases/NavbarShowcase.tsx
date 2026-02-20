import React from 'react';
import { TextureConfig } from '../../types';
import { ShowcaseLayout } from './ShowcaseLayout';
import { NeoNavbar } from '../NeoComponents';
import { Menu, Layout } from 'lucide-react';
import { BUTTON_HANDOFF } from '../../data/handoff';
import { InspectableItem } from '../InspectableItem';

interface NavbarShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const NavbarShowcase: React.FC<NavbarShowcaseProps> = ({ config, isInspectorMode, onBack }) => {
    const MENU_ITEMS = [
        { label: 'Products', href: '#' },
        { label: 'Solutions', href: '#' },
        { label: 'Resources', href: '#' },
        { label: 'Pricing', href: '#' },
    ];

    return (
        <ShowcaseLayout
            title="Navbar"
            description="Responsive top-level navigation."
            config={config}
            isInspectorMode={isInspectorMode}
            handoff={BUTTON_HANDOFF}
            onBack={onBack}
            controls={[
                {
                    type: 'select',
                    key: 'navbarPosition',
                    label: 'Position',
                    options: ['sticky', 'fixed', 'static']
                },
                {
                    type: 'toggle',
                    key: 'navbarTransparent',
                    label: 'Transparent',
                }
            ]}
            tabs={[
                { id: 'sticky', label: 'Sticky', icon: Layout },
                { id: 'mobile', label: 'Mobile View', icon: Menu },
            ]}
        >
            {(activeTab, localConfig) => (
                <div className="relative w-full h-[400px] border-2 border-dashed border-current/20 rounded-xl overflow-hidden bg-white/5">
                    {activeTab === 'sticky' && (
                        <div className="absolute inset-0 overflow-y-auto">
                            <InspectableItem component="NeoNavbar" componentProps={{ variant: localConfig.navbarPosition || 'sticky' }} config={config} label="Sticky Navbar">
                                <NeoNavbar
                                    config={localConfig}
                                    menuItems={MENU_ITEMS}
                                    variant={localConfig.navbarPosition as any || 'sticky'}
                                    style={localConfig.navbarTransparent ? { backgroundColor: 'transparent', backdropFilter: 'none', borderBottom: 'none' } : undefined}
                                />
                            </InspectableItem>
                            <div className="p-8 space-y-8 opacity-20">
                                <div className="h-64 bg-current rounded-xl" />
                                <div className="h-64 bg-current rounded-xl" />
                                <div className="h-64 bg-current rounded-xl" />
                            </div>
                        </div>
                    )}
                    {activeTab === 'mobile' && (
                        <div className="flex justify-center items-center h-full">
                            <iframe
                                className="w-[375px] h-full border-x-4 border-black/10 bg-white"
                                srcDoc={`
                                    <html>
                                        <body style="margin:0; font-family: sans-serif;">
                                            <div id="root"></div>
                                        </body>
                                    </html>
                                `}
                            >
                                <div className="w-[375px] h-full bg-white relative overflow-hidden">
                                    <NeoNavbar config={localConfig} menuItems={MENU_ITEMS} variant="static" />
                                    <div className="p-4 text-center opacity-50">
                                        Mock Mobile Viewport
                                    </div>
                                </div>
                            </iframe>
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <span className="bg-black text-white px-4 py-2 rounded-lg shadow-xl font-bold">Resize Window to Test Real Mobile Menu</span>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </ShowcaseLayout>
    );
};
