import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { ShowcaseLayout } from './ShowcaseLayout';
import { TreePine, FileCode, Folder } from 'lucide-react';
import { NeoTree, TreeItem } from '../NeoComponents';
import { TREE_HANDOFF } from '../../data/handoff';
import { InspectableItem } from '../InspectableItem';

interface Props {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

const TREE_DATA: TreeItem[] = [
    {
        id: 'src', label: 'src', children: [
            {
                id: 'components', label: 'components', children: [
                    { id: 'NeoButton.tsx', label: 'NeoButton.tsx' },
                    { id: 'NeoCard.tsx', label: 'NeoCard.tsx' },
                    { id: 'NeoInput.tsx', label: 'NeoInput.tsx' }
                ]
            },
            {
                id: 'utils', label: 'utils', children: [
                    { id: 'helpers.ts', label: 'helpers.ts' },
                    { id: 'constants.ts', label: 'constants.ts' }
                ]
            },
            { id: 'App.tsx', label: 'App.tsx' },
            { id: 'index.css', label: 'index.css' }
        ]
    },
    { id: 'public', label: 'public', children: [{ id: 'favicon.ico', label: 'favicon.ico' }] },
    { id: 'package.json', label: 'package.json' },
    { id: 'tsconfig.json', label: 'tsconfig.json' }
];

export const TreeShowcase: React.FC<Props> = ({ config, isInspectorMode, onBack }) => {
    const [selectedId, setSelectedId] = useState<string>('App.tsx');
    const [selectedItem, setSelectedItem] = useState<TreeItem | null>(null);

    const handleSelect = (item: TreeItem) => {
        setSelectedId(item.id);
        setSelectedItem(item);
    };

    return (
        <ShowcaseLayout
            title="Tree View"
            description="Hierarchical file explorer navigation."
            config={config}
            isInspectorMode={isInspectorMode}
            handoff={TREE_HANDOFF}
            onBack={onBack}
            controls={[]}
            tabs={[{ id: 'default', label: 'Preview', icon: TreePine }]}
        >
            {(_, localConfig) => (
                <div className="flex flex-col md:flex-row gap-8 p-8 max-w-5xl mx-auto h-[500px]">

                    {/* Tree Side */}
                    <div className="w-full md:w-1/3 flex flex-col gap-2">
                        <label className="text-sm font-bold opacity-50 uppercase">Explorer</label>
                        <div className="flex-1 overflow-auto">
                            <InspectableItem component="NeoTree" componentProps={{}} config={config} label="Tree Component">
                                <NeoTree
                                    config={localConfig}
                                    data={TREE_DATA}
                                    selectedId={selectedId}
                                    onSelect={handleSelect}
                                />
                            </InspectableItem>
                        </div>
                    </div>

                    {/* Preview Side */}
                    <div className="flex-1 flex flex-col gap-2">
                        <label className="text-sm font-bold opacity-50 uppercase">Preview</label>
                        <div className="flex-1 border-2 border-black rounded-xl bg-white shadow-[4px_4px_0px_black] p-8 flex items-center justify-center relative overflow-hidden">
                            {/* Grid pattern */}
                            <div className="absolute inset-0 opacity-10"
                                style={{ backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`, backgroundSize: '20px 20px' }}
                            />

                            {selectedItem ? (
                                <div className="text-center space-y-4 relative z-10 animate-in fade-in zoom-in-95 duration-300">
                                    <div className="w-20 h-20 bg-neo-pink rounded-xl border-2 border-black flex items-center justify-center mx-auto shadow-[4px_4px_0px_black]">
                                        {selectedItem.children ? <Folder size={40} className="text-white" /> : <FileCode size={40} className="text-white" />}
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black">{selectedItem.label}</h3>
                                        <p className="opacity-60 font-mono text-sm mt-1">{selectedItem.id}</p>
                                    </div>
                                    <div className="inline-block px-4 py-1 bg-black text-white text-xs font-bold rounded-full">
                                        {selectedItem.children ? 'DIRECTORY' : 'FILE'}
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center opacity-40">Search file...</div>
                            )}
                        </div>
                    </div>

                </div>
            )}
        </ShowcaseLayout>
    );
};
