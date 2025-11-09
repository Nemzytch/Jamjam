import { Editor, Group2d, ShapeUtil, SvgExportContext, TLArrowShape, TLArrowShapeProps, TLHandle, TLHandleDragInfo, TLResizeInfo, TLShapePartial, TLShapeUtilCanBeLaidOutOpts, TLShapeUtilCanBindOpts, TLShapeUtilCanvasSvgDef } from '@tldraw/editor';
import { ArrowShapeOptions } from './arrow-types';
/** @public */
export declare class ArrowShapeUtil extends ShapeUtil<TLArrowShape> {
    static type: "arrow";
    static props: import("@tldraw/editor").RecordProps<TLArrowShape>;
    static migrations: import("@tldraw/editor").MigrationSequence;
    options: ArrowShapeOptions;
    canEdit(): boolean;
    canBind({ toShapeType }: TLShapeUtilCanBindOpts<TLArrowShape>): boolean;
    canSnap(): boolean;
    hideResizeHandles(): boolean;
    hideRotateHandle(): boolean;
    hideSelectionBoundsBg(): boolean;
    hideSelectionBoundsFg(): boolean;
    hideInMinimap(): boolean;
    canBeLaidOut(shape: TLArrowShape, info: TLShapeUtilCanBeLaidOutOpts): boolean;
    getFontFaces(shape: TLArrowShape): import("@tldraw/editor").TLFontFace[];
    getDefaultProps(): TLArrowShape['props'];
    getGeometry(shape: TLArrowShape): Group2d;
    getHandles(shape: TLArrowShape): TLHandle[];
    getText(shape: TLArrowShape): string;
    onHandleDrag(shape: TLArrowShape, info: TLHandleDragInfo<TLArrowShape>): ({
        id: import("@tldraw/editor").TLShapeId;
        meta?: Partial<import("@tldraw/editor").JsonObject> | undefined;
        props?: Partial<TLArrowShapeProps> | undefined;
        type: "arrow";
    } & Partial<Omit<TLArrowShape, "id" | "meta" | "props" | "type">>) | {
        id: import("@tldraw/editor").TLShapeId;
        props: {
            bend: number;
        };
        type: "arrow";
    } | {
        id: import("@tldraw/editor").TLShapeId;
        props: {
            elbowMidPoint: number;
        };
        type: "arrow";
    } | undefined;
    private onArcMidpointHandleDrag;
    private onElbowMidpointHandleDrag;
    private onTerminalHandleDrag;
    onTranslateStart(shape: TLArrowShape): ({
        id: import("@tldraw/editor").TLShapeId;
        meta?: Partial<import("@tldraw/editor").JsonObject> | undefined;
        props?: Partial<TLArrowShapeProps> | undefined;
        type: "arrow";
    } & Partial<Omit<TLArrowShape, "id" | "meta" | "props" | "type">>) | undefined;
    onTranslate(initialShape: TLArrowShape, shape: TLArrowShape): void;
    private readonly _resizeInitialBindings;
    onResize(shape: TLArrowShape, info: TLResizeInfo<TLArrowShape>): {
        props: {
            bend: number;
            end: import("@tldraw/editor").VecModel;
            start: import("@tldraw/editor").VecModel;
        };
    };
    onDoubleClickHandle(shape: TLArrowShape, handle: TLHandle): TLShapePartial<TLArrowShape> | void;
    component(shape: TLArrowShape): import("react/jsx-runtime").JSX.Element | null;
    indicator(shape: TLArrowShape): import("react/jsx-runtime").JSX.Element | null;
    onEditStart(shape: TLArrowShape): void;
    toSvg(shape: TLArrowShape, ctx: SvgExportContext): import("react/jsx-runtime").JSX.Element;
    getCanvasSvgDefs(): TLShapeUtilCanvasSvgDef[];
    getInterpolatedProps(startShape: TLArrowShape, endShape: TLArrowShape, progress: number): TLArrowShapeProps;
}
export declare function getArrowLength(editor: Editor, shape: TLArrowShape): number;
//# sourceMappingURL=ArrowShapeUtil.d.ts.map