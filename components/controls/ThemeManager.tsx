import React, { useState } from 'react';
import { TextureConfig, SavedTheme } from '../../types';
import { Save, Trash2, ChevronDown, ChevronUp } from 'lucide-react';

interface ThemeManagerProps {
    config: TextureConfig;
    setConfig: (config: TextureConfig) => void;
    savedThemes: SavedTheme[];
    setSavedThemes: React.Dispatch<React.SetStateAction<SavedTheme[]>>;
}

export const ThemeManager: React.FC<ThemeManagerProps> = ({ config, setConfig, savedThemes, setSavedThemes }) => {
    const [themeName, setThemeName] = useState('');
    const [isOpen, setIsOpen] = useState(false);

    const handleSaveTheme = () => {
        if (!themeName) return;
        const newTheme: SavedTheme = {
            id: Date.now().toString(),
            name: themeName,
            config: { ...config },
            createdAt: Date.now()
        };
        setSavedThemes([...savedThemes, newTheme]);
        setThemeName('');
    };

    const handleDeleteTheme = (id: string) => {
        setSavedThemes(savedThemes.filter(t => t.id !== id));
    };

    return (
        <div className="border-b border-white/10 last:border-b-0">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
            >
                <div className="flex items-center gap-3 font-bold uppercase text-xs tracking-widest text-white">
                    <Save className="w-4 h-4" />
                    <span className="font-bold uppercase tracking-wide">Theme Manager</span>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {isOpen && (
                <div className="p-4 bg-transparent animate-in slide-in-from-top-2 duration-200">
                    <div className="mb-4 flex gap-2">
                        <input
                            type="text"
                            placeholder="Theme Name..."
                            value={themeName}
                            onChange={(e) => setThemeName(e.target.value)}
                            className="flex-1 p-2 text-sm bg-black/40 border border-white/10 text-white font-bold focus:outline-none focus:border-neo-pink rounded"
                        />
                        <button
                            onClick={handleSaveTheme}
                            disabled={!themeName}
                            className="bg-neo-cyan text-neo-dark px-3 font-bold uppercase text-xs disabled:opacity-50 hover:bg-neo-cyan/80 transition-colors rounded"
                        >
                            Save
                        </button>
                    </div>

                    <div className="space-y-2">
                        {savedThemes.length === 0 && <p className="text-xs opacity-50 italic text-slate-400">No saved themes yet.</p>}
                        {savedThemes.map(theme => (
                            <div key={theme.id} className="flex items-center justify-between p-2 bg-white/5 border border-white/10 group hover:border-neo-cyan/50 rounded transition-colors">
                                <span
                                    onClick={() => setConfig(theme.config)}
                                    className="font-bold text-sm cursor-pointer hover:text-neo-cyan text-slate-200"
                                >
                                    {theme.name}
                                </span>
                                <button onClick={() => handleDeleteTheme(theme.id)} className="opacity-20 group-hover:opacity-100 hover:text-red-400 transition-opacity text-white">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
