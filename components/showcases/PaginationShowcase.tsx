import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { ShowcaseLayout } from './ShowcaseLayout';
import { ChevronsLeft } from 'lucide-react';
import { NeoPagination } from '../NeoComponents';
import { BUTTON_HANDOFF } from '../../data/handoff';
import { InspectableItem } from '../InspectableItem';

interface Props {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const PaginationShowcase: React.FC<Props> = ({ config, isInspectorMode, onBack }) => {
    const [page, setPage] = useState(3);
    return (
        <ShowcaseLayout
            title="Pagination"
            description="Navigate between pages."
            config={config}
            isInspectorMode={isInspectorMode}
            handoff={BUTTON_HANDOFF}
            onBack={onBack}
            controls={[]}
            tabs={[{ id: 'default', label: 'Preview', icon: ChevronsLeft }]}
        >
            {(_, localConfig) => (
                <div className="flex flex-col items-center justify-center p-12 gap-4">
                    <InspectableItem component="NeoPagination" componentProps={{ currentPage: page, totalPages: 10 }} config={config} label="Pagination">
                        <NeoPagination
                            config={localConfig}
                            currentPage={page}
                            totalPages={10}
                            onPageChange={setPage}
                        />
                    </InspectableItem>
                    <div className="text-sm opacity-50">Page {page} of 10</div>
                </div>
            )}
        </ShowcaseLayout>
    );
};
