import { useState, useCallback, useRef } from 'react';
import { TextureConfig } from '../types';

interface HistoryState {
    past: TextureConfig[];
    present: TextureConfig;
    future: TextureConfig[];
}

export const useDesignHistory = (initialConfig: TextureConfig) => {
    const [history, setHistory] = useState<HistoryState>({
        past: [],
        present: initialConfig,
        future: []
    });

    // We use a ref to track if we should ignore the next update (useful for sliding)
    // but for now, we'll just implement basic push/undo/redo

    // Limits history stack size
    const MAX_HISTORY = 50;

    const pushState = useCallback((newConfig: TextureConfig) => {
        setHistory(curr => {
            // If new config is identical to present, ignore (dedupe)
            if (JSON.stringify(curr.present) === JSON.stringify(newConfig)) {
                return curr;
            }

            const newPast = [...curr.past, curr.present].slice(-MAX_HISTORY);
            return {
                past: newPast,
                present: newConfig,
                future: [] // Clear future on new change
            };
        });
    }, []);

    const undo = useCallback(() => {
        setHistory(curr => {
            if (curr.past.length === 0) return curr;

            const previous = curr.past[curr.past.length - 1];
            const newPast = curr.past.slice(0, -1);

            return {
                past: newPast,
                present: previous,
                future: [curr.present, ...curr.future]
            };
        });
    }, []);

    const redo = useCallback(() => {
        setHistory(curr => {
            if (curr.future.length === 0) return curr;

            const next = curr.future[0];
            const newFuture = curr.future.slice(1);

            return {
                past: [...curr.past, curr.present],
                present: next,
                future: newFuture
            };
        });
    }, []);

    const canUndo = history.past.length > 0;
    const canRedo = history.future.length > 0;

    return {
        config: history.present,
        pushState,
        undo,
        redo,
        canUndo,
        canRedo,
        historyDeep: history.past.length
    };
};
