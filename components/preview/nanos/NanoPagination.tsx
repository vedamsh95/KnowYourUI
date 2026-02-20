import React, { useState } from 'react';
import { TextureConfig } from '../../../types';
import { NeoPagination } from '../../NeoComponents';
import { NanoWrapper } from './NanoWrapper';

interface NanoProps {
    config: TextureConfig;
}

export const NanoPagination: React.FC<NanoProps> = ({ config }) => {
    const [page, setPage] = useState(1);

    return (
        <NanoWrapper config={config}>
            <div className="transform scale-90">
                <NeoPagination
                    config={config}
                    currentPage={page}
                    totalPages={5}
                    onPageChange={setPage}
                />
            </div>
        </NanoWrapper>
    );
};
