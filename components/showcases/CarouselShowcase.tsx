import React from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoCarousel } from '../NeoComponents';
import { InspectableItem } from '../InspectableItem';

interface CarouselShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

export const CarouselShowcase: React.FC<CarouselShowcaseProps> = ({ config }) => {
    const slides = [
        <div key="1" className="h-48 bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">Slide 1</div>,
        <div key="2" className="h-48 bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold">Slide 2</div>,
        <div key="3" className="h-48 bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white font-bold">Slide 3</div>,
    ];

    return (
        <MatrixLayout
            title="Carousel"
            columns={['Standard', 'Autoplay']}
            rows={['Default']}
        >
            <div className="grid grid-cols-2 gap-12 items-start justify-items-center w-full px-12">
                <InspectableItem component="NeoCarousel" componentProps={{}} config={config} label="Manual Carousel">
                    <div className="w-full">
                        <NeoCarousel config={config} items={slides} />
                        <p className="text-center mt-4 text-sm opacity-50">Manual Navigation</p>
                    </div>
                </InspectableItem>
                <InspectableItem component="NeoCarousel" componentProps={{ autoplay: true, interval: 3000 }} config={config} label="Autoplay Carousel">
                    <div className="w-full">
                        <NeoCarousel config={config} items={slides} autoplay interval={3000} />
                        <p className="text-center mt-4 text-sm opacity-50">Autoplay (3s)</p>
                    </div>
                </InspectableItem>
            </div>
        </MatrixLayout>
    );
};
