import React from 'react';
import { TextureConfig } from '../../types';
import { MatrixLayout } from '../layouts/MatrixLayout';
import { NeoButton } from '../NeoComponents';
import { InspectableItem } from '../InspectableItem';

interface CodeBlockShowcaseProps {
    config: TextureConfig;
    isInspectorMode?: boolean;
    onBack: () => void;
}

const CodeSnippet = ({ lang, code, title }: { lang: string, code: string, title: string }) => (
    <div className="w-full rounded-xl bg-gray-950 text-gray-100 font-mono text-xs shadow-xl border border-white/10 overflow-hidden">
        <div className="flex justify-between items-center px-4 py-2 border-b border-white/10 bg-white/5">
            <span className="opacity-70">{title}</span>
            <span className="text-[10px] uppercase opacity-50">{lang}</span>
        </div>
        <pre className="p-4 overflow-x-auto">
            <code>{code}</code>
        </pre>
    </div>
);

export const CodeBlockShowcase: React.FC<CodeBlockShowcaseProps> = ({ config }) => {
    return (
        <MatrixLayout
            title="Code Blocks"
            columns={['TypeScript', 'CSS', 'JSON', 'HTML']}
            rows={['Standard']}
        >
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 items-start justify-items-center w-full px-4">
                <InspectableItem component="CodeSnippet" componentProps={{ lang: 'ts' }} config={config} label="TypeScript Block">
                    <CodeSnippet
                        lang="ts"
                        title="utils.ts"
                        code={`function add(a: number, b: number) {\n  return a + b;\n}`}
                    />
                </InspectableItem>
                <InspectableItem component="CodeSnippet" componentProps={{ lang: 'css' }} config={config} label="CSS Block">
                    <CodeSnippet
                        lang="css"
                        title="style.css"
                        code={`.btn {\n  color: white;\n  background: blue;\n}`}
                    />
                </InspectableItem>
                <InspectableItem component="CodeSnippet" componentProps={{ lang: 'json' }} config={config} label="JSON Block">
                    <CodeSnippet
                        lang="json"
                        title="config.json"
                        code={`{\n  "theme": "dark",\n  "version": 1.0\n}`}
                    />
                </InspectableItem>
                <InspectableItem component="CodeSnippet" componentProps={{ lang: 'html' }} config={config} label="HTML Block">
                    <CodeSnippet
                        lang="html"
                        title="index.html"
                        code={`<div id="app">\n  <h1>Hello</h1>\n</div>`}
                    />
                </InspectableItem>
            </div>
        </MatrixLayout>
    );
};
