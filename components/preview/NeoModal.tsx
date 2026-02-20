import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { TextureConfig } from '../../types';
import { X } from 'lucide-react';
import { getComponentStyles, hexToRgba } from './utils';
import { motion, AnimatePresence } from 'framer-motion';

interface NeoModalProps {
    config: TextureConfig;
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
    footer?: React.ReactNode;
    size?: 's' | 'm' | 'l' | 'xl';
    className?: string;
}

export const NeoModal: React.FC<NeoModalProps> = ({
    config,
    isOpen,
    onClose,
    title,
    children,
    footer,
    size = 'm',
    className = ''
}) => {
    const modalRef = useRef<HTMLDivElement>(null);

    // ... useEffect remains

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };

        if (isOpen) {
            document.body.style.overflow = 'hidden';
            window.addEventListener('keydown', handleEscape);
        }

        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen, onClose]);

    // --- PHYSICS: DEPTH OF FIELD ---
    const physics = config.physics?.modals || { depth: 0 };

    // We utilize AnimatePresence for the exit animations
    // Since this component returns null when !isOpen, we need to wrap the *caller* or change strategy.
    // However, the standard React Portal pattern usually mounts/unmounts. 
    // To animate exit, the parent needs to keep this mounted or we use AnimatePresence *inside* if isOpen is passed down.
    // BUT checking the code: "If !isOpen return null". This prevents AnimatePresence from working if it's inside.
    // Strategy: We will remove the early return and use AnimatePresence to control visibility.

    const widthClass = {
        s: 'max-w-sm',
        m: 'max-w-md',
        l: 'max-w-2xl',
        xl: 'max-w-4xl'
    }[size];

    const systemStyles = getComponentStyles(config, config.cardStyle, config.colors.surface, false);

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
                    animate={{
                        opacity: 1,
                        backdropFilter: physics.depth > 0 ? 'blur(12px)' : 'blur(4px)'
                    }}
                    exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
                >
                    <motion.div
                        ref={modalRef}
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{
                            scale: 1,
                            opacity: 1,
                            y: 0
                        }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 25,
                            bounce: physics.depth > 0 ? 0.4 : 0 // Add bounce if depth is active
                        }}
                        className={`
                            w-full relative flex flex-col max-h-[90vh]
                            ${widthClass} ${className}
                        `}
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            ...systemStyles,
                            borderRadius: '16px', // Enforce rounded
                            color: config.colors.text,
                            fontFamily: config.fontFamily,
                            // If depth is enabled, we could add a standard shadow or glow
                            boxShadow: physics.depth > 0 ? '0 25px 50px -12px rgba(0, 0, 0, 0.5)' : systemStyles.boxShadow
                        }}
                    >
                        {/* Header */}
                        <div
                            className="flex items-center justify-between p-6"
                            style={{ borderBottom: `1px solid ${hexToRgba(config.colors.text, 10)}` }}
                        >
                            <h3 className="text-lg font-bold">{title}</h3>
                            <button
                                onClick={onClose}
                                className="p-1 hover:bg-black/5 rounded-full transition-colors opacity-60 hover:opacity-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Body */}
                        <div className="p-6 overflow-y-auto">
                            {children}
                        </div>

                        {/* Footer */}
                        {footer && (
                            <div
                                className="flex items-center justify-end gap-4 p-6"
                                style={{
                                    borderTop: `1px solid ${hexToRgba(config.colors.text, 10)}`,
                                    backgroundColor: hexToRgba(config.colors.text, 2)
                                }}
                            >
                                {footer}
                            </div>
                        )}
                    </motion.div>

                    {/* Backdrop click to close */}
                    <div
                        className="absolute inset-0 z-[-1]"
                        onClick={onClose}
                    />
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
};
