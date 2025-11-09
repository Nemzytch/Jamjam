import { Box, Vec } from '@tldraw/editor';
export declare const numArcSegmentsPerCorner = 10;
export declare const roundedRectangleDataSize: number;
export declare function pie(array: Float32Array, { center, radius, numArcSegments, startAngle, endAngle, offset, }: {
    center: Vec;
    radius: number;
    numArcSegments?: number;
    startAngle?: number;
    endAngle?: number;
    offset?: number;
}): Float32Array<ArrayBufferLike>;
/** @internal **/
export declare function rectangle(array: Float32Array, offset: number, x: number, y: number, w: number, h: number): void;
export declare function roundedRectangle(data: Float32Array, box: Box, radius: number): number;
//# sourceMappingURL=minimap-webgl-shapes.d.ts.map