import { Page } from '@playwright/test';
export interface FPSMetrics {
    averageFps: number;
    minFps: number;
    maxFps: number;
    totalFrames: number;
    duration: number;
    samples: number[];
}
export declare class E2EFpsTracker {
    private page;
    private isTracking;
    private startTime;
    private frameCount;
    private fpsSamples;
    private rafId;
    private sampleInterval;
    constructor(page: Page);
    start(): Promise<void>;
    stop(): Promise<FPSMetrics>;
    measureInteraction<T>(interactionFn: () => Promise<T>, options?: {
        warmupMs?: number;
        measureMs?: number;
    }): Promise<{
        result: T;
        metrics: FPSMetrics;
    }>;
    isTrackingActive(): Promise<boolean>;
}
//# sourceMappingURL=fps-tracker.d.ts.map