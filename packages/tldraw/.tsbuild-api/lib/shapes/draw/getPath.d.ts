import { TLDefaultDashStyle, TLDrawShape, TLDrawShapeSegment, Vec } from '@tldraw/editor';
import { StrokeOptions } from '../shared/freehand/types';
export declare function getHighlightFreehandSettings({ strokeWidth, showAsComplete, }: {
    showAsComplete: boolean;
    strokeWidth: number;
}): StrokeOptions;
export declare function getFreehandOptions(shapeProps: {
    dash: TLDefaultDashStyle;
    isComplete: boolean;
    isPen: boolean;
}, strokeWidth: number, forceComplete: boolean, forceSolid: boolean): StrokeOptions;
export declare function getPointsFromSegments(segments: TLDrawShapeSegment[]): Vec[];
export declare function getDrawShapeStrokeDashArray(shape: TLDrawShape, strokeWidth: number, dotAdjustment: number): string;
//# sourceMappingURL=getPath.d.ts.map