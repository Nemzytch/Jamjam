import { Circle2d, Polygon2d, ShapeUtil, TLDrawShapeSegment, TLHighlightShape, TLHighlightShapeProps, TLResizeInfo } from '@tldraw/editor';
/** @public */
export interface HighlightShapeOptions {
    /**
     * The maximum number of points in a line before the draw tool will begin a new shape.
     * A higher number will lead to poor performance while drawing very long lines.
     */
    readonly maxPointsPerShape: number;
    readonly underlayOpacity: number;
    readonly overlayOpacity: number;
}
/** @public */
export declare class HighlightShapeUtil extends ShapeUtil<TLHighlightShape> {
    static type: "highlight";
    static props: import("@tldraw/editor").RecordProps<TLHighlightShape>;
    static migrations: import("@tldraw/editor").TLPropsMigrations;
    options: HighlightShapeOptions;
    hideResizeHandles(shape: TLHighlightShape): boolean;
    hideRotateHandle(shape: TLHighlightShape): boolean;
    hideSelectionBoundsFg(shape: TLHighlightShape): boolean;
    getDefaultProps(): TLHighlightShape['props'];
    getGeometry(shape: TLHighlightShape): Circle2d | Polygon2d;
    component(shape: TLHighlightShape): import("react/jsx-runtime").JSX.Element;
    backgroundComponent(shape: TLHighlightShape): import("react/jsx-runtime").JSX.Element;
    indicator(shape: TLHighlightShape): import("react/jsx-runtime").JSX.Element;
    toSvg(shape: TLHighlightShape): import("react/jsx-runtime").JSX.Element;
    toBackgroundSvg(shape: TLHighlightShape): import("react/jsx-runtime").JSX.Element;
    onResize(shape: TLHighlightShape, info: TLResizeInfo<TLHighlightShape>): {
        props: {
            segments: TLDrawShapeSegment[];
        };
    };
    getInterpolatedProps(startShape: TLHighlightShape, endShape: TLHighlightShape, t: number): TLHighlightShapeProps;
}
//# sourceMappingURL=HighlightShapeUtil.d.ts.map