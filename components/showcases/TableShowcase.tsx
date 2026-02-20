import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoTable } from '../NeoComponents';
import { InspectableItem } from '../InspectableItem';

interface TableShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const TableShowcase: React.FC<TableShowcaseProps> = ({ config }) => {
    const generateData = (count: number) => {
        return Array.from({ length: count }).map((_, i) => ({
            id: i + 1,
            name: `Project ${String.fromCharCode(65 + i)}`,
            status: i % 3 === 0 ? 'Active' : i % 3 === 1 ? 'Pending' : 'Completed',
            date: `2024-02-${String(i + 1).padStart(2, '0')}`,
            budget: `$${(i + 1) * 1200}`
        }));
    };

    const columns = [
        { key: 'id', header: 'ID', sortable: true },
        { key: 'name', header: 'Project Name', sortable: true },
        { key: 'status', header: 'Status', sortable: true },
        { key: 'date', header: 'Create Date', sortable: true },
        { key: 'budget', header: 'Budget', sortable: true },
    ];

    const data = generateData(5);

    return (
        <MatrixLayout
            title="Data Tables"
            description="Responsive, sortable, and filterable data grids."
            variant="stack"
        >
            <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider opacity-60">Standard Table</h3>
                <InspectableItem component="NeoTable" componentProps={{ hoverable: true }} config={config} label="Standard Table">
                    <NeoTable
                        config={config}
                        columns={columns}
                        data={data}
                        hoverable
                    />
                </InspectableItem>
            </div>

            <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider opacity-60">Compact Striped Table</h3>
                <InspectableItem component="NeoTable" componentProps={{ density: 'compact', striped: true, hoverable: true }} config={config} label="Compact Striped">
                    <NeoTable
                        config={config}
                        columns={columns}
                        data={data}
                        density="compact"
                        striped
                        hoverable
                    />
                </InspectableItem>
            </div>

            <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider opacity-60">Minimal Table</h3>
                <InspectableItem component="NeoTable" componentProps={{ variant: 'minimal' }} config={config} label="Minimal Table">
                    <NeoTable
                        config={config}
                        columns={columns}
                        data={data.slice(0, 3)}
                        variant="minimal"
                    />
                </InspectableItem>
            </div>

        </MatrixLayout>
    );
};
