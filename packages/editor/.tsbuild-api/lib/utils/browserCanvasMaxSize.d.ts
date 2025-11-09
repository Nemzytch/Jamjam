/** @internal */
export interface CanvasMaxSize {
    maxWidth: number;
    maxHeight: number;
    maxArea: number;
}
/**
 * Tests ability to read pixel data from canvas elements of various dimensions
 * by decreasing canvas height and/or width until a test succeeds.
 */
export declare function getCanvasSize(dimension: 'area' | 'height' | 'width'): number;
/** @internal */
export declare function clampToBrowserMaxCanvasSize(width: number, height: number): number[];
//# sourceMappingURL=browserCanvasMaxSize.d.ts.map