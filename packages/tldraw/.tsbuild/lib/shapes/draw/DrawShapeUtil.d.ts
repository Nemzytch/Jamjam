import { Circle2d, Polyline2d, ShapeUtil, SvgExportContext, TLDrawShape, TLDrawShapeProps, TLDrawShapeSegment, TLResizeInfo, TLShapeUtilCanvasSvgDef } from '@tldraw/editor';
/** @public */
export interface DrawShapeOptions {
    /**
     * The maximum number of points in a line before the draw tool will begin a new shape.
     * A higher number will lead to poor performance while drawing very long lines.
     */
    readonly maxPointsPerShape: number;
}
/** @public */
export declare class DrawShapeUtil extends ShapeUtil<TLDrawShape> {
    static type: "draw";
    static props: import("@tldraw/editor").RecordProps<TLDrawShape>;
    static migrations: import("@tldraw/editor").TLPropsMigrations;
    options: DrawShapeOptions;
    hideResizeHandles(shape: TLDrawShape): boolean;
    hideRotateHandle(shape: TLDrawShape): boolean;
    hideSelectionBoundsFg(shape: TLDrawShape): boolean;
    getDefaultProps(): TLDrawShape['props'];
    getGeometry(shape: TLDrawShape): Polyline2d | Circle2d;
    component(shape: TLDrawShape): import("react/jsx-runtime").JSX.Element;
    indicator(shape: TLDrawShape): import("react/jsx-runtime").JSX.Element;
    toSvg(shape: TLDrawShape, ctx: SvgExportContext): import("react/jsx-runtime").JSX.Element;
    getCanvasSvgDefs(): TLShapeUtilCanvasSvgDef[];
    onResize(shape: TLDrawShape, info: TLResizeInfo<TLDrawShape>): {
        props: {
            segments: TLDrawShapeSegment[];
        };
    };
    expandSelectionOutlinePx(shape: TLDrawShape): number;
    getInterpolatedProps(startShape: TLDrawShape, endShape: TLDrawShape, t: number): TLDrawShapeProps;
}
//# sourceMappingURL=DrawShapeUtil.d.ts.map