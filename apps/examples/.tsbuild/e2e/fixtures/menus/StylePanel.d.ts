import { Locator, Page } from '@playwright/test';
export declare class StylePanel {
    readonly page: Page;
    readonly stylesArray: string[];
    readonly colors: {
        [key: string]: Locator;
    };
    readonly fill: {
        [key: string]: Locator;
    };
    readonly dash: {
        [key: string]: Locator;
    };
    readonly size: {
        [key: string]: Locator;
    };
    readonly font: {
        [key: string]: Locator;
    };
    readonly align: {
        [key: string]: Locator;
    };
    constructor(page: Page);
    getAfterElementStyle(style: Locator, property: string): Promise<string>;
    isActive(style: Locator): Promise<void>;
    isInactive(style: Locator): Promise<void>;
    getElement(): Locator;
}
//# sourceMappingURL=StylePanel.d.ts.map