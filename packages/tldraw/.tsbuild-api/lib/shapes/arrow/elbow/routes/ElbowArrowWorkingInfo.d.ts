import { Box, Vec } from '@tldraw/editor';
import { ElbowArrowBoxEdges, ElbowArrowInfoWithoutRoute, ElbowArrowOptions } from '../definitions';
/**
 * A transform that can be applied when working on elbow arrows. This only models flipping x/y or
 * transposing x/y (for 90 degree rotations).
 */
export interface ElbowArrowTransform {
    readonly x: -1 | 1;
    readonly y: -1 | 1;
    readonly transpose: boolean;
}
export declare const ElbowArrowTransform: {
    FlipX: {
        readonly transpose: false;
        readonly x: -1;
        readonly y: 1;
    };
    FlipY: {
        readonly transpose: false;
        readonly x: 1;
        readonly y: -1;
    };
    Identity: {
        readonly transpose: false;
        readonly x: 1;
        readonly y: 1;
    };
    Rotate180: {
        readonly transpose: false;
        readonly x: -1;
        readonly y: -1;
    };
    Rotate270: {
        readonly transpose: true;
        readonly x: 1;
        readonly y: -1;
    };
    Rotate90: {
        readonly transpose: true;
        readonly x: -1;
        readonly y: 1;
    };
};
export declare function transformElbowArrowTransform(a: ElbowArrowTransform, b: ElbowArrowTransform): {
    transpose: boolean;
    x: -1 | 1;
    y: -1 | 1;
};
export declare function debugElbowArrowTransform(transform: ElbowArrowTransform): "FlipX" | "FlipY" | "Identity" | "Rotate180" | "Rotate270" | "Rotate90" | "spooky (transpose + flip both)" | "Transpose";
export interface ElbowArrowWorkingBox {
    original: Box;
    expanded: Box;
    edges: ElbowArrowBoxEdges;
    isPoint: boolean;
}
export declare class ElbowArrowWorkingInfo {
    options: ElbowArrowOptions;
    A: ElbowArrowWorkingBox;
    B: ElbowArrowWorkingBox;
    common: {
        expanded: Box;
        original: Box;
    };
    gapX: number;
    gapY: number;
    midX: null | number;
    midY: null | number;
    bias: Vec;
    constructor(info: ElbowArrowInfoWithoutRoute);
    transform: ElbowArrowTransform;
    inverse: ElbowArrowTransform;
    apply(transform: ElbowArrowTransform): void;
    reset(): void;
    vec(x: number, y: number): Vec;
}
//# sourceMappingURL=ElbowArrowWorkingInfo.d.ts.map