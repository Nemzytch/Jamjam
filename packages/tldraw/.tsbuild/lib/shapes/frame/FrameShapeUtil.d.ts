import { BaseBoxShapeUtil, Geometry2d, SvgExportContext, TLClickEventInfo, TLDragShapesOutInfo, TLDragShapesOverInfo, TLFrameShape, TLFrameShapeProps, TLResizeInfo, TLShape, TLShapeUtilConstructor } from '@tldraw/editor';
/** @public */
export interface FrameShapeOptions {
    /**
     * When true, the frame will display colors for the shape's headings and background.
     */
    showColors: boolean;
}
export declare function defaultEmptyAs(str: string, dflt: string): string;
/** @public */
export declare class FrameShapeUtil extends BaseBoxShapeUtil<TLFrameShape> {
    static type: "frame";
    static props: import("@tldraw/editor").RecordProps<TLFrameShape>;
    static migrations: import("@tldraw/editor").TLPropsMigrations;
    options: FrameShapeOptions;
    static configure<T extends TLShapeUtilConstructor<any, any>>(this: T, options: T extends new (...args: any[]) => {
        options: infer Options;
    } ? Partial<Options> : never): T;
    canEdit(): boolean;
    canResize(): boolean;
    canResizeChildren(): boolean;
    isExportBoundsContainer(): boolean;
    getDefaultProps(): TLFrameShape['props'];
    getAriaDescriptor(shape: TLFrameShape): string;
    getGeometry(shape: TLFrameShape): Geometry2d;
    getText(shape: TLFrameShape): string | undefined;
    component(shape: TLFrameShape): import("react/jsx-runtime").JSX.Element;
    toSvg(shape: TLFrameShape, ctx: SvgExportContext): import("react/jsx-runtime").JSX.Element;
    indicator(shape: TLFrameShape): import("react/jsx-runtime").JSX.Element;
    providesBackgroundForChildren(): boolean;
    getClipPath(shape: TLFrameShape): import("@tldraw/editor").Vec[];
    canReceiveNewChildrenOfType(shape: TLShape): boolean;
    onResize(shape: any, info: TLResizeInfo<any>): any;
    getInterpolatedProps(startShape: TLFrameShape, endShape: TLFrameShape, t: number): TLFrameShapeProps;
    onDoubleClickEdge(shape: TLFrameShape, info: TLClickEventInfo): {
        id: import("@tldraw/editor").TLShapeId;
        type: "frame";
        props: {
            w: number;
            h: number;
        };
    } | undefined;
    onDoubleClickCorner(shape: TLFrameShape): {
        id: import("@tldraw/editor").TLShapeId;
        type: "frame";
    };
    onDragShapesIn(shape: TLFrameShape, draggingShapes: TLShape[], { initialParentIds, initialIndices }: TLDragShapesOverInfo): void;
    onDragShapesOut(shape: TLFrameShape, draggingShapes: TLShape[], info: TLDragShapesOutInfo): void;
}
//# sourceMappingURL=FrameShapeUtil.d.ts.map