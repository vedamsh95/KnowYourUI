import React from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoMarquee } from '../preview/NeoMarquee';
import { Badge } from 'lucide-react';
import { InspectableItem } from '../InspectableItem';

interface MarqueeShowcaseProps {
    config: TextureConfig;
}

export const MarqueeShowcase: React.FC<MarqueeShowcaseProps> = ({ config }) => {
    return (
        <MatrixLayout
            title="Marquee"
            description="Infinite scrolling content for announcements, parters, or aesthetic vibes."
            variant="stack"
        >
            <div className="space-y-12 w-full max-w-4xl mx-auto">

                {/* 1. Classic */}
                <div className="space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider opacity-60">Classic (Left)</h3>
                    <InspectableItem component="NeoMarquee" componentProps={{ speed: 20 }} config={config} label="Classic Marquee">
                        <div className="border border-white/10 rounded-lg bg-white/5 overflow-hidden py-4">
                            <NeoMarquee speed={20}>
                                <span className="text-2xl font-black uppercase text-white mx-4">Breaking News</span>
                                <span className="text-2xl font-black uppercase text-white/20 mx-4">///</span>
                                <span className="text-2xl font-black uppercase text-neo-cyan mx-4">New Feature Dropped</span>
                                <span className="text-2xl font-black uppercase text-white/20 mx-4">///</span>
                                <span className="text-2xl font-black uppercase text-white mx-4">System Update v2.5</span>
                                <span className="text-2xl font-black uppercase text-white/20 mx-4">///</span>
                            </NeoMarquee>
                        </div>
                    </InspectableItem>
                </div>

                {/* 2. Reverse & Fast */}
                <div className="space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider opacity-60">Reverse & Fast</h3>
                    <InspectableItem component="NeoMarquee" componentProps={{ variant: 'reverse', speed: 10 }} config={config} label="Reverse Marquee">
                        <div className="border border-white/10 rounded-lg bg-white/5 overflow-hidden py-4">
                            <NeoMarquee variant="reverse" speed={10}>
                                <div className="flex bg-neo-pink text-white px-4 py-1 rounded font-bold uppercase text-sm mx-4">Sale</div>
                                <div className="flex bg-neo-cyan text-neo-dark px-4 py-1 rounded font-bold uppercase text-sm mx-4">New</div>
                                <div className="flex bg-purple-500 text-white px-4 py-1 rounded font-bold uppercase text-sm mx-4">Hot</div>
                                <div className="flex bg-white text-black px-4 py-1 rounded font-bold uppercase text-sm mx-4">Trending</div>
                            </NeoMarquee>
                        </div>
                    </InspectableItem>
                </div>

                {/* 3. Parallax */}
                <div className="space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider opacity-60">Parallax Depth</h3>
                    <InspectableItem component="NeoMarquee" componentProps={{ variant: 'parallax', speed: 30 }} config={config} label="Parallax Marquee">
                        <div className="border border-white/10 rounded-lg bg-black/40 overflow-hidden py-8 relative">
                            <div className="absolute inset-0 bg-grid-white/[0.05]" />
                            <NeoMarquee variant="parallax" speed={30}>
                                {[1, 2, 3, 4, 5].map(i => (
                                    <div key={i} className="w-32 h-32 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center mx-8 backdrop-blur-sm">
                                        <span className="text-4xl font-black text-white/20">0{i}</span>
                                    </div>
                                ))}
                            </NeoMarquee>
                        </div>
                    </InspectableItem>
                </div>

                {/* 4. Vertical Ticker */}
                <div className="space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider opacity-60">Vertical Ticker</h3>
                    <InspectableItem component="NeoMarquee" componentProps={{ variant: 'vertical' }} config={config} label="Vertical Marquee">
                        <div className="grid grid-cols-3 gap-4 h-[300px]">
                            <div className="border border-white/10 rounded-lg bg-white/5 overflow-hidden relative">
                                <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/50 via-transparent to-black/50 pointer-events-none" />
                                <NeoMarquee variant="vertical" speed={15} direction="up">
                                    {['BTC', 'ETH', 'SOL', 'ADA', 'DOT'].map(coin => (
                                        <div key={coin} className="text-center py-2 border-b border-white/5 w-full">
                                            <div className="font-bold text-white">{coin}</div>
                                            <div className="text-xs text-green-400">+2.5%</div>
                                        </div>
                                    ))}
                                </NeoMarquee>
                            </div>
                            <div className="border border-white/10 rounded-lg bg-white/5 overflow-hidden relative">
                                <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/50 via-transparent to-black/50 pointer-events-none" />
                                <NeoMarquee variant="vertical" speed={25} direction="down">
                                    {['NASDAQ', 'S&P 500', 'DOW', 'FTSE', 'NIKKEI'].map(index => (
                                        <div key={index} className="text-center py-2 border-b border-white/5 w-full">
                                            <div className="font-bold text-white">{index}</div>
                                            <div className="text-xs text-red-400">-0.4%</div>
                                        </div>
                                    ))}
                                </NeoMarquee>
                            </div>
                            <div className="border border-white/10 rounded-lg bg-white/5 overflow-hidden relative flex items-center justify-center">
                                <NeoMarquee variant="vertical" speed={5} direction="up">
                                    <div className="w-2 h-2 rounded-full bg-white/20 mx-auto my-4" />
                                    <div className="w-2 h-2 rounded-full bg-white/20 mx-auto my-4" />
                                    <div className="w-2 h-2 rounded-full bg-white/20 mx-auto my-4" />
                                </NeoMarquee>
                            </div>
                        </div>
                    </InspectableItem>
                </div>

                {/* 5. Interactive (Pause on Hover) */}
                <div className="space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider opacity-60">Interactive (Pause on Hover)</h3>
                    <InspectableItem component="NeoMarquee" componentProps={{ speed: 15, pauseOnHover: true }} config={config} label="Interactive Marquee">
                        <div className="border border-white/10 rounded-lg bg-neo-pink/10 overflow-hidden py-4 border-dashed border-neo-pink/30">
                            <NeoMarquee speed={15} pauseOnHover={true}>
                                <div className="mx-8 px-4 py-2 bg-neo-pink text-white font-bold rounded cursor-pointer hover:scale-110 transition-transform">
                                    Hover Me
                                </div>
                                <div className="mx-8 px-4 py-2 bg-neo-pink text-white font-bold rounded cursor-pointer hover:scale-110 transition-transform">
                                    To Pause
                                </div>
                                <div className="mx-8 px-4 py-2 bg-neo-pink text-white font-bold rounded cursor-pointer hover:scale-110 transition-transform">
                                    The Scroll
                                </div>
                            </NeoMarquee>
                        </div>
                    </InspectableItem>
                </div>
            </div>
        </MatrixLayout>
    );
};
