import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { hexToRgba } from './utils';

interface NeoCarouselProps {
    config: TextureConfig;
    items: React.ReactNode[];
    className?: string;
    autoplay?: boolean;
    interval?: number;
}

export const NeoCarousel: React.FC<NeoCarouselProps> = ({
    config,
    items,
    className = '',
    autoplay = false,
    interval = 3000
}) => {
    const [activeIndex, setActiveIndex] = useState(0);

    const next = () => setActiveIndex((prev) => (prev + 1) % items.length);
    const prev = () => setActiveIndex((prev) => (prev - 1 + items.length) % items.length);

    // Autoplay
    React.useEffect(() => {
        if (!autoplay) return;
        const timer = setInterval(next, interval);
        return () => clearInterval(timer);
    }, [autoplay, interval, items.length]);

    const buttonStyle: React.CSSProperties = {
        backgroundColor: config.colors.surface,
        color: config.colors.text,
        boxShadow: config.shadowOffset > 0 ? `0 4px 6px ${hexToRgba(config.colors.text, 20)}` : 'none',
        border: `1px solid ${hexToRgba(config.colors.text, 10)}`
    };

    return (
        <div className={`relative w-full overflow-hidden rounded-2xl group ${className}`}>
            <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
                {items.map((item, idx) => (
                    <div key={idx} className="w-full flex-shrink-0">
                        {item}
                    </div>
                ))}
            </div>

            {/* Controls */}
            <button
                onClick={prev}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full backdrop-blur opacity-0 group-hover:opacity-100 transition-all duration-300"
                style={buttonStyle}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(-50%) scale(1)'}
            >
                <ChevronLeft size={20} />
            </button>
            <button
                onClick={next}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full backdrop-blur opacity-0 group-hover:opacity-100 transition-all duration-300"
                style={buttonStyle}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(-50%) scale(1)'}
            >
                <ChevronRight size={20} />
            </button>

            {/* Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {items.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setActiveIndex(idx)}
                        className={`w-2 h-2 rounded-full transition-all duration-300`}
                        style={{
                            width: activeIndex === idx ? '24px' : '8px',
                            backgroundColor: activeIndex === idx ? config.colors.surface : hexToRgba(config.colors.surface, 50),
                            boxShadow: `0 2px 4px ${hexToRgba('#000000', 30)}`
                        }}
                    />
                ))}
            </div>
        </div>
    );
};
