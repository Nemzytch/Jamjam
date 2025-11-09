import { Box, ElbowArrowSnap, Geometry2d, TLShapeId, Vec, VecLike } from '@tldraw/editor';
/**
 * The side of a box that an elbow arrow could enter/exit from.
 * @public
 */
export type ElbowArrowSide = 'bottom' | 'left' | 'right' | 'top';
/**
 * The reason a particular side of a shape was chosen for an elbow arrow to enter / exit. Used only
 * for debugging information.
 *
 * - `manual`: The side was chosen because the user indicated this was the desired side
 * - `auto`: The side was chosen automatically based on heuristics for nice-looking arrows
 * - `fallback`: We couldn't draw a route to the edge the user indicated, so fell back to our
 *   heuristics
 *
 * @internal
 */
export type ElbowArrowSideReason = 'auto' | 'fallback' | 'manual';
/**
 * A route for an elbow arrow.
 *
 * @public
 */
export interface ElbowArrowRoute {
    /**
     * The name of the route - this is used only for debugging.
     * @internal
     */
    name: string;
    /** The vertices of the route. Draw a line through them to see the route. */
    points: Vec[];
    /** The total distance of the route, in arrow-space pixels. */
    distance: number;
    /**
     * Why did we pick edge A?
     * @internal
     */
    aEdgePicking: ElbowArrowSideReason;
    /**
     * Why did we pick edge B?
     * @internal
     */
    bEdgePicking: ElbowArrowSideReason;
    /**
     * Some points on the line are there for more informative than display reasons - e.g. where the
     * midpoint handle is. If we draw these in our "draw" style, the line will look weird. We still
     * need them for some of the calculations we do, but we want to skip them specifically when
     * rendering the arrow.
     */
    skipPointsWhenDrawing: Set<Vec>;
    /**
     * The midpoint handle of the route, if any.
     */
    midpointHandle: ElbowArrowMidpointHandle | null;
}
/**
 * Part of an {@link ElbowArrowRoute} that describes a handle for dragging the midpoint line, a line
 * roughly halfway between the two shapes.
 * @public
 */
export interface ElbowArrowMidpointHandle {
    axis: 'x' | 'y';
    /** The start point of the segment in the route that the handle is on. */
    segmentStart: VecLike;
    /** The end point of the segment in the route that the handle is on. */
    segmentEnd: VecLike;
    /** The position of the handle, in arrow-space. */
    point: VecLike;
}
export declare const ElbowArrowSides: readonly ["right", "bottom", "left", "top"];
/**
 * Extracted from {@link ArrowShapeOptions}. Options for one specific arrow.
 * @public
 */
export interface ElbowArrowOptions {
    expandElbowLegLength: number;
    minElbowLegLength: number;
    elbowMidpoint: number;
}
/**
 * Vectors that point out of each side of a box.
 */
export declare const ElbowArrowSideDeltas: {
    readonly bottom: {
        readonly x: 0;
        readonly y: 1;
    };
    readonly left: {
        readonly x: -1;
        readonly y: 0;
    };
    readonly right: {
        readonly x: 1;
        readonly y: 0;
    };
    readonly top: {
        readonly x: 0;
        readonly y: -1;
    };
};
/**
 * The axis along when each side of a box lies.
 */
export declare const ElbowArrowSideAxes: {
    readonly bottom: "y";
    readonly left: "x";
    readonly right: "x";
    readonly top: "y";
};
/**
 * The opposite of each side of a box.
 */
export declare const ElbowArrowSideOpposites: {
    readonly bottom: "top";
    readonly left: "right";
    readonly right: "left";
    readonly top: "bottom";
};
export declare const ElbowArrowAxes: {
    readonly x: {
        readonly cross: "y";
        readonly crossMid: "midY";
        readonly gap: "gapX";
        readonly hiEdge: "right";
        readonly loEdge: "left";
        readonly midRange: "midXRange";
        readonly self: "x";
        readonly size: "width";
        readonly v: (x: number, y: number) => Vec;
    };
    readonly y: {
        readonly cross: "x";
        readonly crossMid: "midX";
        readonly gap: "gapY";
        readonly hiEdge: "bottom";
        readonly loEdge: "top";
        readonly midRange: "midYRange";
        readonly self: "y";
        readonly size: "height";
        readonly v: (y: number, x: number) => Vec;
    };
};
export type ElbowArrowAxis = (typeof ElbowArrowAxes)[keyof typeof ElbowArrowAxes];
export type ElbowArrowSideWithAxis = 'x' | 'y' | ElbowArrowSide;
/** @public */
export interface ElbowArrowBoxes {
    /** The starting bounding box */
    A: Box;
    /** The ending bounding box */
    B: Box;
    /** The common bounding box of A and B */
    common: Box;
}
/** @public */
export interface ElbowArrowRange {
    min: number;
    max: number;
}
/**
 * An edge on a box.
 * @public
 */
export interface ElbowArrowEdge {
    /**
     * The co-ordinate of the edge. An x-coordinate if left/right, a y-coordinate if top/bottom.
     */
    value: number;
    /**
     * The co-ordinate of the edge, expanded by {@link ArrowShapeOptions.expandElbowLegLength}. May
     * be null if the target is a point.
     */
    expanded: null | number;
    /**
     * The usable range of the edge along its cross-axis. Y-coordinates if left/right, x-coordinated
     * if top/bottom.
     */
    cross: ElbowArrowRange;
    /**
     * The point of the target along the edge, constrained to within {@link ElbowArrowEdge.cross}.
     */
    crossTarget: number;
    /**
     * Whether the cross-axis range is shrunk from the original range to make space for the other shape.
     */
    isPartial: boolean;
}
/**
 * The usable range of the edges of a box. Each edge might be null if the edge is not usable for
 * entry/exit.
 * @public
 */
export interface ElbowArrowBoxEdges {
    top: ElbowArrowEdge | null;
    right: ElbowArrowEdge | null;
    bottom: ElbowArrowEdge | null;
    left: ElbowArrowEdge | null;
}
/**
 * @public
 */
export interface ElbowArrowBox {
    /** The original bounding box */
    original: Box;
    /**
     * The bounding box, expanded by {@link ArrowShapeOptions.expandElbowLegLength}.
     */
    expanded: Box;
}
/**
 * @public
 */
export interface ElbowArrowTargetBox extends ElbowArrowBox {
    /** What specific point in the box are we aiming for? */
    target: Vec;
    /**
     * If true, the arrow should end at `target`. If false, the arrow should end at the edge of the
     * shape, pointing at `target`.
     */
    isExact: boolean;
    /**
     * How far away from this box should the arrow terminate to leave space for the arrowhead?
     */
    arrowheadOffset: number;
    /**
     * The minimum length of the segment of the arrow that actually reaches the target - and has the
     * arrowhead on it.
     */
    minEndSegmentLength: number;
    /**
     * The usable edges of the box.
     */
    edges: ElbowArrowBoxEdges;
    /**
     * The geometry of the bound shape, in arrow space.
     */
    geometry: Geometry2d | null;
    /**
     * Are we treating this target as a single point in space rather than a bounding box?
     */
    isPoint: boolean;
}
/** @public */
export interface ElbowArrowInfoWithoutRoute {
    /**
     * The options used for this elbow arrow
     */
    options: ElbowArrowOptions;
    /**
     * If false, A is the start shape and B is the end shape. If true, A is the end shape and B is
     * the start shape.
     */
    swapOrder: boolean;
    /**
     * One of the two shapes we're drawing an arrow between. Could be either the start or end
     * depending on `swapOrder`.
     */
    A: ElbowArrowTargetBox;
    /**
     * The other shape we're drawing an arrow between. Could be either the start or end
     * depending on `swapOrder`.
     */
    B: ElbowArrowTargetBox;
    /**
     * The common bounding box of A and B.
     */
    common: ElbowArrowBox;
    /**
     * The gap between the right edge of A and the left edge of B.
     */
    gapX: number;
    /**
     * The gap between the bottom edge of A and the top edge of B.
     */
    gapY: number;
    /**
     * The X coordinate of the middle line between the two boxes. If the boxes are too close or
     * overlap, this may be null.
     */
    midX: null | number;
    /**
     * The Y coordinate of the middle line between the two boxes. If the boxes are too close or
     * overlap, this may be null.
     */
    midY: null | number;
}
/** @public */
export interface ElbowArrowInfo extends ElbowArrowInfoWithoutRoute {
    /**
     * The route of the arrow.
     */
    route: ElbowArrowRoute | null;
    midXRange: {
        hi: number;
        lo: number;
    } | null;
    midYRange: {
        hi: number;
        lo: number;
    } | null;
}
export interface ElbowArrowTerminal {
    /**
     * The id of the shape we're binding to, if any.
     */
    targetShapeId: null | TLShapeId;
    /**
     * The side of the box that the arrow should enter from.
     */
    side: ElbowArrowSideWithAxis | null;
    /**
     * The bounding box of the shape. May have width/height of 0 if the shape is a point.
     */
    bounds: Box;
    /**
     * The geometry of the we're binding to, if it exists.
     */
    geometry: Geometry2d | null;
    /**
     * The target point of the arrow.
     */
    target: Vec;
    /**
     * How far away from the target should the arrow terminate to leave space for the arrowhead?
     */
    arrowheadOffset: number;
    /**
     * The minimum length of the segment of the arrow that actually reaches the target - and has the
     * arrowhead on it.
     */
    minEndSegmentLength: number;
    /**
     * Whether the target is an exact point. within a shape's geometry.
     */
    isExact: boolean;
    /**
     * Whether the target is a point, rather than a bounding box
     */
    isPoint: boolean;
    /**
     * How did this binding get snapped to the target shape?
     */
    snap: ElbowArrowSnap;
}
//# sourceMappingURL=definitions.d.ts.map