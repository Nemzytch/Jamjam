import { Locator, Page } from '@playwright/test';
export declare class Toolbar {
    readonly page: Page;
    readonly toolLock: Locator;
    readonly moreToolsButton: Locator;
    readonly moreToolsPopover: Locator;
    readonly mobileStylesButton: Locator;
    readonly tools: {
        [key: string]: Locator;
    };
    readonly popOverTools: {
        [key: string]: Locator;
    };
    constructor(page: Page);
    clickTool(tool: Locator): Promise<void>;
    isSelected(tool: Locator): Promise<void>;
    isNotSelected(tool: Locator): Promise<void>;
}
//# sourceMappingURL=Toolbar.d.ts.map