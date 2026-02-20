import React from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { Command } from 'lucide-react';
import { NeoButton } from '../NeoComponents';
import { InspectableItem } from '../InspectableItem';

interface CommandPaletteShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const CommandPaletteShowcase: React.FC<CommandPaletteShowcaseProps> = ({ config }) => {
    return (
        <MatrixLayout
            title="Command Palette"
            columns={['Trigger Button', 'Inline Mockup']}
            rows={['Default']}
        >
            <div className="grid grid-cols-2 gap-12 items-start justify-items-center w-full max-w-4xl mx-auto">
                <InspectableItem component="NeoButton" componentProps={{ variant: 'outline' }} config={config} label="Command Trigger">
                    <div className="flex flex-col items-center gap-4">
                        <NeoButton config={config} variant="outline" className="w-64 justify-between text-muted-foreground">
                            <span className="flex items-center gap-2"><Command size={14} /> Search...</span>
                            <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
                                <span className="text-xs">⌘</span>K
                            </kbd>
                        </NeoButton>
                        <p className="text-sm opacity-50">Button Trigger</p>
                    </div>
                </InspectableItem>

                <InspectableItem component="CommandPalette" componentProps={{}} config={config} label="Command Palette Mockup">
                    <div className="w-full max-w-md p-2 rounded-xl border border-black/10 shadow-2xl bg-white dark:bg-black/90 dark:border-white/10">
                        <div className="p-3 border-b border-black/5 dark:border-white/5 flex items-center gap-2">
                            <Command size={16} className="opacity-30" />
                            <span className="text-sm opacity-50">Type a command...</span>
                        </div>
                        <div className="p-2 space-y-1">
                            <div className="px-2 py-1.5 rounded bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-sm font-medium flex justify-between">
                                <span>Create new file</span>
                                <span className="text-xs opacity-50">Ctrl+N</span>
                            </div>
                            <div className="px-2 py-1.5 rounded hover:bg-black/5 dark:hover:bg-white/5 text-sm flex justify-between opacity-70">
                                <span>Search project</span>
                                <span className="text-xs opacity-50">Ctrl+P</span>
                            </div>
                        </div>
                    </div>
                </InspectableItem>
            </div>
        </MatrixLayout>
    );
};
