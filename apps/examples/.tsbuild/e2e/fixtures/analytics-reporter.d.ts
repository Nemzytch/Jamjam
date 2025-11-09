import { PerformanceTestResult } from './perf-utils';
export interface AnalyticsConfig {
    enabled: boolean;
    projectKey?: string;
    apiHost?: string;
}
export declare class PerformanceAnalyticsReporter {
    private config;
    constructor(config?: AnalyticsConfig);
    reportPerformanceMetrics(results: PerformanceTestResult[], testContext: {
        testName: string;
        timestamp: string;
        gitCommit?: string;
        branch?: string;
        ciEnvironment?: string;
    }): Promise<void>;
    private formatPayload;
    private sendToPostHog;
    reportRegressionAlert(result: PerformanceTestResult, testContext: any): Promise<void>;
}
export declare function createAnalyticsReporter(): PerformanceAnalyticsReporter;
export declare function getTestContext(testName: string): {
    testName: string;
    timestamp: string;
    gitCommit: string | undefined;
    branch: string | undefined;
    ciEnvironment: string;
};
//# sourceMappingURL=analytics-reporter.d.ts.map