import { Page } from '@playwright/test';
import { EndToEndApi } from '../../src/misc/EndToEndApi';
import { ActionsMenu } from './menus/ActionsMenu';
import { HelpMenu } from './menus/HelpMenu';
import { MainMenu } from './menus/MainMenu';
import { MenuClickCapture } from './menus/MenuClickCapture';
import { NavigationPanel } from './menus/NavigationPanel';
import { PageMenu } from './menus/PageMenu';
import { RichTextToolbar } from './menus/RichTextToolbar';
import { StylePanel } from './menus/StylePanel';
import { Toolbar } from './menus/Toolbar';
interface Fixtures {
    menuClickCapture: MenuClickCapture;
    toolbar: Toolbar;
    richTextToolbar: RichTextToolbar;
    stylePanel: StylePanel;
    actionsMenu: ActionsMenu;
    helpMenu: HelpMenu;
    mainMenu: MainMenu;
    pageMenu: PageMenu;
    navigationPanel: NavigationPanel;
    api: ReturnType<typeof makeApiFixture>;
    isMac: boolean;
}
export type ApiFixture = {
    [K in keyof EndToEndApi]: (...args: Parameters<EndToEndApi[K]>) => Promise<ReturnType<EndToEndApi[K]>>;
};
declare function makeApiFixture(keys: {
    [K in keyof EndToEndApi]: true;
}, page: Page): ApiFixture;
declare const test: import("@playwright/test").TestType<import("@playwright/test").PlaywrightTestArgs & import("@playwright/test").PlaywrightTestOptions & Fixtures, import("@playwright/test").PlaywrightWorkerArgs & import("@playwright/test").PlaywrightWorkerOptions>;
export default test;
//# sourceMappingURL=fixtures.d.ts.map