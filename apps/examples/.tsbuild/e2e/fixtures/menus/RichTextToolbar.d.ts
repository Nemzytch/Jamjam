import { Locator, Page } from '@playwright/test';
export declare class RichTextToolbar {
    readonly page: Page;
    container: Locator;
    readonly tools: {
        [key: string]: Locator;
    };
    constructor(page: Page);
    clickTool(tool: Locator): Promise<void>;
    isSelected(tool: Locator): Promise<void>;
    isNotSelected(tool: Locator): Promise<void>;
    getSelectionBounds(): Promise<{
        x: number;
        y: number;
        w: number;
        h: number;
    } | undefined>;
}
//# sourceMappingURL=RichTextToolbar.d.ts.map