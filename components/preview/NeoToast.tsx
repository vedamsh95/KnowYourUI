import React, { createContext, useContext, useState, useEffect } from 'react';
import { TextureConfig } from '../../types';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { createPortal } from 'react-dom';
import { getComponentStyles, hexToRgba } from './utils';

type ToastType = 'success' | 'error' | 'warning' | 'info';

interface Toast {
    id: string;
    message: string;
    type: ToastType;
}

interface ToastContextType {
    showToast: (message: string, type: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within a NeoToastProvider');
    }
    return context;
};

interface NeoToastProps {
    config: TextureConfig;
    toast: Toast;
    onClose: (id: string) => void;
}

const NeoToastItem: React.FC<NeoToastProps> = ({ config, toast, onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose(toast.id);
        }, 3000);
        return () => clearTimeout(timer);
    }, [toast.id, onClose]);

    const styles = {
        success: { color: '#22c55e', icon: <CheckCircle size={18} /> },
        error: { color: '#ef4444', icon: <AlertCircle size={18} /> },
        warning: { color: '#eab308', icon: <AlertTriangle size={18} /> },
        info: { color: '#3b82f6', icon: <Info size={18} /> },
    }[toast.type];

    const systemStyles = getComponentStyles(config, config.cardStyle, config.colors.surface, false);

    return (
        <div
            className={`
                flex items-center gap-3 px-4 py-3 mb-3 min-w-[300px]
                animate-in slide-in-from-right-full duration-300
            `}
            style={{
                ...systemStyles,
                // We want high opacity surface for toasts usually
                backgroundColor: config.colors.surface,
                // Border/Accent on left or full border?
                // Let's do a full border in the semantic color if it's not brutal
                borderColor: config.borderWidth > 0 ? (config.designSystem === 'neo-brutal' ? config.colors.text : styles.color) : 'transparent',
                // Or maybe just a left border accent?
                borderLeft: `4px solid ${styles.color}`,
                fontFamily: config.fontFamily,
                color: config.colors.text
            }}
        >
            <div style={{ color: styles.color }}>{styles.icon}</div>
            <span className="flex-1 text-sm font-medium">{toast.message}</span>
            <button onClick={() => onClose(toast.id)} className="opacity-70 hover:opacity-100">
                <X size={16} />
            </button>
        </div>
    );
};

export const NeoToastProvider: React.FC<{ children: React.ReactNode; config: TextureConfig }> = ({ children, config }) => {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const showToast = (message: string, type: ToastType) => {
        const id = Math.random().toString(36).substr(2, 9);
        setToasts((prev) => [...prev, { id, message, type }]);
    };

    const closeToast = (id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    };

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            {createPortal(
                <div className="fixed top-4 right-4 z-[9999] flex flex-col items-end">
                    {toasts.map((toast) => (
                        <NeoToastItem key={toast.id} config={config} toast={toast} onClose={closeToast} />
                    ))}
                </div>,
                document.body
            )}
        </ToastContext.Provider>
    );
};
