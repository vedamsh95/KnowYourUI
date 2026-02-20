import React, { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

interface AccordionItemProps {
    title: string;
    icon?: React.ReactNode;
    children: React.ReactNode;
}

export const AccordionItem: React.FC<AccordionItemProps> = ({ title, icon, children }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-white/10 last:border-b-0">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors"
            >
                <div className="flex items-center gap-3 font-bold uppercase text-xs tracking-widest text-white">
                    {icon}
                    {title}
                </div>
                <div className="text-white/50">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
            </button>
            {isOpen && <div className="p-4 pt-0 select-none animate-in fade-in slide-in-from-top-1 duration-200 text-white">{children}</div>}
        </div>
    );
};
