import React, { createContext, useContext, useState, ReactNode } from 'react';

type DesignMode = 'preview' | 'design' | 'inspector';
type DesignScope = 'global' | 'modular';

interface DesignContextType {
    mode: DesignMode;
    setMode: (mode: DesignMode) => void;
    scope: DesignScope;
    setScope: (scope: DesignScope) => void;
    selectedId: string | null;
    setSelectedId: (id: string | null) => void;
}

const DesignContext = createContext<DesignContextType | undefined>(undefined);

export const DesignProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [mode, setMode] = useState<DesignMode>('preview');
    const [scope, setScope] = useState<DesignScope>('global');
    const [selectedId, setSelectedId] = useState<string | null>(null);

    // Reset selection when switching modes
    const handleSetMode = (newMode: DesignMode) => {
        setMode(newMode);
        if (newMode === 'preview') {
            setSelectedId(null);
        }
    };

    return (
        <DesignContext.Provider value={{
            mode,
            setMode: handleSetMode,
            scope,
            setScope,
            selectedId,
            setSelectedId
        }}>
            {children}
        </DesignContext.Provider>
    );
};

export const useDesign = () => {
    const context = useContext(DesignContext);
    if (context === undefined) {
        throw new Error('useDesign must be used within a DesignProvider');
    }
    return context;
};
