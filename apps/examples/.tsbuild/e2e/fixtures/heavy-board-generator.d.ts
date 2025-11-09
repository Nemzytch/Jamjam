import { Page } from '@playwright/test';
export interface HeavyBoardOptions {
    shapeCount?: number;
    includeGroups?: boolean;
    includeText?: boolean;
    includeArrows?: boolean;
    canvasWidth?: number;
    canvasHeight?: number;
    seed?: number;
}
export declare class HeavyBoardGenerator {
    private page;
    constructor(page: Page);
    generateHeavyBoard(options?: HeavyBoardOptions): Promise<void>;
    setupStressTestBoard(shapeCount: number): Promise<void>;
    getShapeCount(): Promise<number>;
    selectRandomShapes(count: number, seed?: number): Promise<void>;
}
//# sourceMappingURL=heavy-board-generator.d.ts.map