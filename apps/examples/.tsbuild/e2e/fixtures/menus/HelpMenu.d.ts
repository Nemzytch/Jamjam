import { Locator, Page } from '@playwright/test';
export declare class HelpMenu {
    readonly page: Page;
    readonly helpMenuButton: Locator;
    readonly languagesButton: Locator;
    readonly languagesContent: Locator;
    readonly keyboardShortcutsMenu: KeyboardShortcutsMenu;
    readonly linkGroup: {
        [key: string]: Locator;
    };
    constructor(page: Page);
}
declare class KeyboardShortcutsMenu {
    private readonly page;
    readonly heading: Locator;
    readonly button: Locator;
    readonly closeButton: Locator;
    constructor(page: Page);
}
export {};
//# sourceMappingURL=HelpMenu.d.ts.map