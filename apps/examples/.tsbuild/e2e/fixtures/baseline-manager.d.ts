import { FPSMetrics } from './fps-tracker';
export interface PerformanceBaseline {
    avgFps: number;
    minFps: number;
    maxFps: number;
    timestamp: string;
    environment: {
        platform: string;
        viewport: string;
        browser: string;
    };
}
export interface BaselineData {
    baselines: {
        [platform: string]: {
            [interaction: string]: PerformanceBaseline;
        };
    };
    metadata: {
        lastUpdated: string;
        version: string;
    };
}
export interface ComparisonResult {
    interaction: string;
    current: FPSMetrics;
    baseline: PerformanceBaseline;
    avgFpsChange: number;
    minFpsChange: number;
    isRegression: boolean;
    isImprovement: boolean;
    status: 'pass' | 'warning' | 'fail';
    message: string;
}
export interface Environment {
    platform: string;
    viewport: string;
    browser: string;
}
export declare class BaselineManager {
    private baselineFilePath;
    private regressionThreshold;
    private warningThreshold;
    constructor(baselineDir?: string);
    private loadBaselines;
    private saveBaselines;
    private getPlatformKey;
    private calculatePercentageChange;
    updateBaseline(interaction: string, metrics: FPSMetrics, environment: Environment, force?: boolean): void;
    compareWithBaseline(interaction: string, metrics: FPSMetrics, environment: Environment, autoCreateBaseline?: boolean): ComparisonResult;
    getAllBaselines(): BaselineData;
    getBaseline(interaction: string, environment: Environment): PerformanceBaseline | null;
    deleteBaseline(interaction: string, environment: Environment): boolean;
    setThresholds(regressionThreshold: number, warningThreshold: number): void;
    getThresholds(): {
        regressionThreshold: number;
        warningThreshold: number;
    };
}
//# sourceMappingURL=baseline-manager.d.ts.map