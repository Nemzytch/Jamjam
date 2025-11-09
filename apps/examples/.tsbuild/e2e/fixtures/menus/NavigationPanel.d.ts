import { Locator, Page } from '@playwright/test';
export declare class NavigationPanel {
    private readonly page;
    readonly minimap: Locator;
    readonly zoomMenuButton: Locator;
    readonly toggleButton: Locator;
    readonly zoomMenuItems: {
        [key: string]: Locator;
    };
    constructor(page: Page);
}
//# sourceMappingURL=NavigationPanel.d.ts.map