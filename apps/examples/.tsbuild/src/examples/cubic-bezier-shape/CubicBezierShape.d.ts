import { BoundsSnapGeometry, Geometry2d, HandleSnapGeometry, RecordProps, ShapeUtil, TLBaseShape, TLHandle, TLHandleDragInfo, TLResizeInfo, VecLike } from 'tldraw';
export type MyBezierCurveShape = TLBaseShape<'bezier-curve', {
    start: VecLike;
    cp1: VecLike;
    cp2: VecLike;
    end: VecLike;
}>;
export declare class BezierCurveShapeUtil extends ShapeUtil<MyBezierCurveShape> {
    static type: "bezier-curve";
    static props: RecordProps<MyBezierCurveShape>;
    private isMetaKeyOnTranslateStart;
    private didHitCurveOnTranslateStart;
    getDefaultProps(): MyBezierCurveShape['props'];
    canEdit(): boolean;
    getGeometry(shape: MyBezierCurveShape): Geometry2d;
    hideSelectionBoundsBg(shape: MyBezierCurveShape): boolean;
    hideSelectionBoundsFg(shape: MyBezierCurveShape): boolean;
    hideResizeHandles(shape: MyBezierCurveShape): boolean;
    onResize(shape: MyBezierCurveShape, info: TLResizeInfo<MyBezierCurveShape>): {
        props: {
            start: {
                x: number;
                y: number;
            };
            cp1: {
                x: number;
                y: number;
            };
            cp2: {
                x: number;
                y: number;
            };
            end: {
                x: number;
                y: number;
            };
        };
    };
    getBoundsSnapGeometry(shape: MyBezierCurveShape): BoundsSnapGeometry;
    toSvg(shape: MyBezierCurveShape): import("react/jsx-runtime").JSX.Element;
    getHandles(shape: MyBezierCurveShape): TLHandle[];
    getHandleSnapGeometry(shape: MyBezierCurveShape): HandleSnapGeometry;
    onHandleDrag(shape: MyBezierCurveShape, info: TLHandleDragInfo<MyBezierCurveShape>): {
        props: {
            cp1: {
                x: number;
                y: number;
            };
            start: VecLike;
            cp2: VecLike;
            end: VecLike;
        };
        type: "bezier-curve";
        x: number;
        y: number;
        rotation: number;
        index: import("tldraw").IndexKey;
        parentId: import("tldraw").TLParentId;
        isLocked: boolean;
        opacity: import("tldraw").TLOpacityType;
        meta: import("tldraw").JsonObject;
        id: import("tldraw").TLShapeId;
        typeName: "shape";
    } | {
        props: {
            cp2: {
                x: number;
                y: number;
            };
            start: VecLike;
            cp1: VecLike;
            end: VecLike;
        };
        type: "bezier-curve";
        x: number;
        y: number;
        rotation: number;
        index: import("tldraw").IndexKey;
        parentId: import("tldraw").TLParentId;
        isLocked: boolean;
        opacity: import("tldraw").TLOpacityType;
        meta: import("tldraw").JsonObject;
        id: import("tldraw").TLShapeId;
        typeName: "shape";
    } | {
        props: {};
        type: "bezier-curve";
        x: number;
        y: number;
        rotation: number;
        index: import("tldraw").IndexKey;
        parentId: import("tldraw").TLParentId;
        isLocked: boolean;
        opacity: import("tldraw").TLOpacityType;
        meta: import("tldraw").JsonObject;
        id: import("tldraw").TLShapeId;
        typeName: "shape";
    };
    onTranslateStart(shape: MyBezierCurveShape): void;
    onTranslate(initial: MyBezierCurveShape, current: MyBezierCurveShape): {
        props: {
            cp1: {
                x: number;
                y: number;
            };
            cp2: {
                x: number;
                y: number;
            };
            start: VecLike;
            end: VecLike;
        };
        type: "bezier-curve";
        x: number;
        y: number;
        rotation: number;
        index: import("tldraw").IndexKey;
        parentId: import("tldraw").TLParentId;
        isLocked: boolean;
        opacity: import("tldraw").TLOpacityType;
        meta: import("tldraw").JsonObject;
        id: import("tldraw").TLShapeId;
        typeName: "shape";
    } | undefined;
    component(shape: MyBezierCurveShape): import("react/jsx-runtime").JSX.Element;
    indicator(shape: MyBezierCurveShape): import("react/jsx-runtime").JSX.Element;
    private shouldShowControlLines;
}
//# sourceMappingURL=CubicBezierShape.d.ts.map