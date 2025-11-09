import { ComponentType } from 'react';
export interface Example {
    title: string;
    description: string;
    details: string;
    path: string;
    codeUrl: string;
    hide: boolean;
    category: Category;
    priority: number;
    componentFile: string;
    keywords: string[];
    multiplayer: boolean;
    loadComponent(): Promise<ComponentType<{
        roomId?: string;
    }>>;
}
type Category = 'getting-started' | 'configuration' | 'editor-api' | 'ui' | 'layout' | 'events' | 'shapes/tools' | 'collaboration' | 'data/assets' | 'use-cases';
export declare const examples: {
    id: string;
    value: Example[];
}[];
export {};
//# sourceMappingURL=examples.d.ts.map