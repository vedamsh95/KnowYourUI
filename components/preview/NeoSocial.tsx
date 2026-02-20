import React, { useState } from 'react';
import { TextureConfig } from '../../types';
import { Star, Share2, Copy, Twitter, Facebook, Linkedin } from 'lucide-react';
import { NeoButton } from './NeoButton';
import { NeoPopover } from './NeoPopover';

// --- NeoRating ---
interface NeoRatingProps {
    config: TextureConfig;
    max?: number;
    value?: number;
    onChange?: (value: number) => void;
    readOnly?: boolean;
    className?: string;
}

export const NeoRating: React.FC<NeoRatingProps> = ({
    config,
    max = 5,
    value = 0,
    onChange,
    readOnly = false,
    className = ''
}) => {
    const [hoverValue, setHoverValue] = useState<number | null>(null);
    const activeVal = hoverValue !== null ? hoverValue : value;

    return (
        <div className={`flex gap-1 ${className}`}>
            {Array.from({ length: max }).map((_, i) => {
                const ratingValue = i + 1;
                const isFilled = activeVal >= ratingValue;

                return (
                    <button
                        key={i}
                        type="button"
                        disabled={readOnly}
                        onClick={() => !readOnly && onChange && onChange(ratingValue)}
                        onMouseEnter={() => !readOnly && setHoverValue(ratingValue)}
                        onMouseLeave={() => !readOnly && setHoverValue(null)}
                        className={`transition-transform duration-200 ${!readOnly && 'hover:scale-110'}`}
                        style={{ color: isFilled ? '#fbbf24' : config.colors.text, opacity: isFilled ? 1 : 0.2 }}
                    >
                        <Star size={24} fill={isFilled ? '#fbbf24' : 'none'} />
                    </button>
                );
            })}
        </div>
    );
};

// --- NeoShare ---
interface NeoShareProps {
    config: TextureConfig;
    url?: string;
    title?: string;
    className?: string;
}

export const NeoShare: React.FC<NeoShareProps> = ({
    config,
    url = window.location.href,
    title = 'Check this out!',
    className = ''
}) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <NeoPopover
            config={config}
            trigger={
                <NeoButton config={config} variant="ghost" className={className}>
                    <Share2 size={18} className="mr-2" />
                    Share
                </NeoButton>
            }
            content={
                <div className="p-4 w-64 space-y-4">
                    <h4 className="font-bold text-sm">Share this page</h4>

                    <div className="flex gap-2 justify-center">
                        <button className="p-2 bg-blue-100 text-blue-500 rounded-full hover:bg-blue-200 transition-colors"><Twitter size={20} /></button>
                        <button className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"><Facebook size={20} /></button>
                        <button className="p-2 bg-blue-700 text-white rounded-full hover:bg-blue-800 transition-colors"><Linkedin size={20} /></button>
                    </div>

                    <div className="flex items-center gap-2 p-2 bg-black/5 rounded-lg border border-black/5">
                        <input
                            type="text"
                            readOnly
                            value={url}
                            className="bg-transparent w-full text-xs outline-none opacity-60"
                        />
                        <button onClick={handleCopy} className="text-xs font-bold hover:text-blue-500 transition-colors">
                            {copied ? 'Copied!' : <Copy size={14} />}
                        </button>
                    </div>
                </div>
            }
        />
    );
};
