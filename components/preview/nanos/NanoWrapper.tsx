import React, { useRef } from 'react';
import { TextureConfig } from '../../../types';

interface NanoWrapperProps {
    config: TextureConfig;
    children: React.ReactNode;
    onClick?: () => void; // The navigation click
}

export const NanoWrapper: React.FC<NanoWrapperProps> = ({ config, children, onClick }) => {
    const wrapperRef = useRef<HTMLDivElement>(null);

    // We want the component interactions to Work, but the card click to Navigate.
    // If the user clicks *on* a button, we don't want to navigate.
    // If they click the background, we do.

    const handleContainerClick = (e: React.MouseEvent) => {
        // Simple heuristic: If the event target is interactable, don't trigger nav.
        // But for "Nano" components, we might WANT them to be purely visual sometimes?
        // Design said: "Buttons that ripple and click." -> implying they work.
        // So we need to stop propagation on the children if they are clicked?
        // Actually, if we pass `onClick` to the parent div, bubbling handles it.
        // We just need to ensure the children don't capture it if they are "just looking".

        // Actually, the simplest way is to let the user click the "Card Background" for nav.
        // And if they click the component, they interact with it.
        // We can check if `e.target` is the wrapper itself or a non-interactive area.

        if (onClick) onClick();
    };

    return (
        <div
            className="w-full h-full flex items-center justify-center p-4 relative overflow-hidden group/nano perspective-1000"
            onClick={onClick} // Passing it to the parent NeoCard usually handles it, but here we are INSIDE NeoCard.
        // Wait, ComponentCatalog renders NeoCard -> which has an onClick. 
        // So we don't need another onClick here unless we want to stop propagation.
        >
            <div
                className="transform transition-transform duration-500 ease-out group-hover/nano:scale-110 group-hover/nano:rotate-x-2"
                onClick={(e) => e.stopPropagation()} // Stop navigation when clicking the component!
            >
                {children}
            </div>

            {/* Ambient Glow/Spotlight could go here */}
        </div>
    );
};
