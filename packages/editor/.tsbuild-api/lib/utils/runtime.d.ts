/** @public */
export declare const runtime: {
    hardReset(): void;
    openWindow(url: string, target: string, allowReferrer?: boolean): void;
    refreshPage(): void;
};
/** @public */
export declare function setRuntimeOverrides(input: Partial<typeof runtime>): void;
//# sourceMappingURL=runtime.d.ts.map