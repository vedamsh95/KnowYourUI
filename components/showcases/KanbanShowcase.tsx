import React from 'react';
import { TextureConfig } from '../../types';
import { ShowcaseLayout } from './ShowcaseLayout';
import { Kanban } from 'lucide-react';
import { NeoCard } from '../NeoComponents';
import { BUTTON_HANDOFF } from '../../data/handoff';
import { InspectableItem } from '../InspectableItem';

interface Props {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const KanbanShowcase: React.FC<Props> = ({ config, isInspectorMode, onBack }) => {
    return (
        <ShowcaseLayout
            title="Kanban Board"
            description="Drag and drop task management."
            config={config}
            isInspectorMode={isInspectorMode}
            handoff={BUTTON_HANDOFF}
            onBack={onBack}
            controls={[]}
            tabs={[{ id: 'default', label: 'Preview', icon: Kanban }]}
        >
            {(_, localConfig) => (
                <div className="flex gap-4 overflow-x-auto p-8">
                    <div className="w-64 flex-shrink-0 space-y-3">
                        <div className="flex justify-between items-center text-xs font-bold uppercase opacity-50 px-1">
                            <span>To Do</span>
                            <span>2</span>
                        </div>
                        <InspectableItem component="NeoCard" componentProps={{}} config={config} label="Kanban Todo 1">
                            <NeoCard config={localConfig} className="p-3 text-sm hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing">Research API Endpoints</NeoCard>
                        </InspectableItem>
                        <InspectableItem component="NeoCard" componentProps={{}} config={config} label="Kanban Todo 2">
                            <NeoCard config={localConfig} className="p-3 text-sm hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing">Update Documentation</NeoCard>
                        </InspectableItem>
                    </div>

                    <div className="w-64 flex-shrink-0 space-y-3">
                        <div className="flex justify-between items-center text-xs font-bold uppercase opacity-50 px-1">
                            <span>In Progress</span>
                            <span>1</span>
                        </div>
                        <InspectableItem component="NeoCard" componentProps={{}} config={config} label="Kanban In Progress">
                            <NeoCard config={localConfig} className="p-3 text-sm border-l-4 border-blue-500 hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing">
                                <span className="block font-bold mb-1">Design System</span>
                                <span className="opacity-70 text-xs">Refactoring components</span>
                            </NeoCard>
                        </InspectableItem>
                    </div>

                    <div className="w-64 flex-shrink-0 space-y-3">
                        <div className="flex justify-between items-center text-xs font-bold uppercase opacity-50 px-1">
                            <span>Done</span>
                            <span>1</span>
                        </div>
                        <InspectableItem component="NeoCard" componentProps={{}} config={config} label="Kanban Done">
                            <NeoCard config={localConfig} className="p-3 text-sm opacity-60 line-through bg-black/5">Initial Setup</NeoCard>
                        </InspectableItem>
                    </div>
                </div>
            )}
        </ShowcaseLayout>
    );
};
