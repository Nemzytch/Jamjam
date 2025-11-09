import { Locator, Page } from '@playwright/test';
export declare class PageMenu {
    readonly page: Page;
    readonly pagemenuButton: Locator;
    readonly header: Locator;
    readonly createButton: Locator;
    readonly editButton: Locator;
    readonly pageList: Locator;
    readonly pageItems: Locator;
    constructor(page: Page);
    getPageItem(index: number): Promise<Locator>;
    getPageItemByName(name: string): Locator;
}
//# sourceMappingURL=PageMenu.d.ts.map