import { Locator, Page } from '@playwright/test';
export declare class ActionsMenu {
    readonly page: Page;
    readonly quickActions: {
        [key: string]: Locator;
    };
    readonly mainActions: {
        [key: string]: Locator;
    };
    readonly actionsMenuButton: Locator;
    readonly actionsMenuContent: Locator;
    constructor(page: Page);
}
//# sourceMappingURL=ActionsMenu.d.ts.map