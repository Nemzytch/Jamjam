import { Locator, Page } from '@playwright/test';
export declare class MainMenu {
    readonly page: Page;
    readonly mainMenuButton: Locator;
    readonly buttons: {
        [key: string]: Locator;
    };
    readonly subMenus: {
        [key: string]: Locator[];
    };
    constructor(page: Page);
}
//# sourceMappingURL=MainMenu.d.ts.map