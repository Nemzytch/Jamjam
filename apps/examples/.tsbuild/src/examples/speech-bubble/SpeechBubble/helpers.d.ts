import { Vec } from 'tldraw';
import { SpeechBubbleShape } from './SpeechBubbleUtil';
export declare const getSpeechBubbleVertices: (shape: SpeechBubbleShape) => Vec[];
export declare function getTailIntersectionPoint(shape: SpeechBubbleShape): {
    segmentsIntersection: Vec;
    adjustedIntersection: Vec;
    intersectionSegmentIndex: number;
    insideShape: boolean;
};
//# sourceMappingURL=helpers.d.ts.map