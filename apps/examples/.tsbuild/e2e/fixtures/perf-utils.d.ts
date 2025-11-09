import { Page, PlaywrightTestArgs } from '@playwright/test';
import { ComparisonResult, Environment } from './baseline-manager';
import { FPSMetrics } from './fps-tracker';
export interface PerformanceTestResult {
    interaction: string;
    metrics: FPSMetrics;
    comparison: ComparisonResult;
    environment: Environment;
}
export interface InteractionTestOptions {
    warmupMs?: number;
    measureMs?: number;
    expectMinFps?: number;
}
export declare class PerformanceTestSuite {
    private fpsTracker;
    private baselineManager;
    private boardGenerator;
    private environment;
    constructor(page: Page, browserName: string);
    initialize(page: Page): Promise<void>;
    setupHeavyBoard(shapeCount?: number): Promise<void>;
    private waitForStableFramerate;
    private checkFramerateStability;
    testShapeRotation(options?: InteractionTestOptions): Promise<PerformanceTestResult>;
    testShapeDragging(options?: InteractionTestOptions): Promise<PerformanceTestResult>;
    testShapeResizing(options?: InteractionTestOptions): Promise<PerformanceTestResult>;
    testCanvasPanning(options?: InteractionTestOptions): Promise<PerformanceTestResult>;
    testCanvasZooming(options?: InteractionTestOptions): Promise<PerformanceTestResult>;
    runFullPerformanceTest(): Promise<PerformanceTestResult[]>;
    updateBaseline(interaction: string, metrics: FPSMetrics, force?: boolean): void;
    getBaseline(interaction: string): import("./baseline-manager").PerformanceBaseline | null;
    setThresholds(regressionThreshold: number, warningThreshold: number): void;
    runTestWithBaseline(testFn: () => Promise<{
        metrics: FPSMetrics;
    }>, interaction: string, autoCreate?: boolean): Promise<PerformanceTestResult>;
    private finalizeTestResult;
    private getPage;
    establishBaselines(): Promise<void>;
}
export declare function setupPerformanceTest({ page }: PlaywrightTestArgs, browserName: string): Promise<PerformanceTestSuite>;
export declare function formatPerformanceResults(results: PerformanceTestResult[]): string;
//# sourceMappingURL=perf-utils.d.ts.map