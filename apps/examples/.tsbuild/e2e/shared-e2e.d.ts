import { Locator, Page, PlaywrightTestArgs, PlaywrightWorkerArgs } from '@playwright/test';
export declare function sleep(ms: number): Promise<void>;
export declare function setup({ page, context }: PlaywrightTestArgs & PlaywrightWorkerArgs): Promise<void>;
export declare function setupWithShapes({ page }: PlaywrightTestArgs & PlaywrightWorkerArgs): Promise<void>;
export declare function cleanup({ page }: PlaywrightTestArgs): Promise<void>;
export declare function setupPage(page: PlaywrightTestArgs['page']): Promise<void>;
export declare function setupPageWithShapes(page: PlaywrightTestArgs['page']): Promise<void>;
export declare function cleanupPage(page: PlaywrightTestArgs['page']): Promise<void>;
export declare function getAllShapeLabels(page: PlaywrightTestArgs['page']): Promise<string[]>;
export declare function getAllShapeTypes(page: PlaywrightTestArgs['page']): Promise<(string | null)[]>;
export declare function withMenu<T>(page: Page, path: string, cb: (item: Locator) => Promise<T>): Promise<T>;
export declare function clickMenu(page: Page, path: string): Promise<void>;
export declare function sleepFrames(frames?: number): Promise<void>;
//# sourceMappingURL=shared-e2e.d.ts.map