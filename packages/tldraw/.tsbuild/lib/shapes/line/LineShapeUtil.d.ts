import { HandleSnapGeometry, ShapeUtil, TLHandle, TLHandleDragInfo, TLLineShape, TLLineShapePoint, TLResizeInfo } from '@tldraw/editor';
import { PathBuilderGeometry2d } from '../shared/PathBuilder';
/** @public */
export declare class LineShapeUtil extends ShapeUtil<TLLineShape> {
    static type: "line";
    static props: import("@tldraw/editor").RecordProps<TLLineShape>;
    static migrations: import("@tldraw/editor").TLPropsMigrations;
    hideResizeHandles(): boolean;
    hideRotateHandle(): boolean;
    hideSelectionBoundsFg(): boolean;
    hideSelectionBoundsBg(): boolean;
    hideInMinimap(): boolean;
    getDefaultProps(): TLLineShape['props'];
    getGeometry(shape: TLLineShape): PathBuilderGeometry2d;
    getHandles(shape: TLLineShape): TLHandle[];
    onResize(shape: TLLineShape, info: TLResizeInfo<TLLineShape>): {
        props: {
            points: {
                [x: string]: {
                    id: string;
                    index: import("@tldraw/editor").IndexKey;
                    x: number;
                    y: number;
                };
            };
        };
    };
    onBeforeCreate(next: TLLineShape): void | TLLineShape;
    onHandleDrag(shape: TLLineShape, { handle }: TLHandleDragInfo<TLLineShape>): {
        props: {
            points: {
                [x: string]: TLLineShapePoint | {
                    id: string;
                    index: import("@tldraw/editor").IndexKey;
                    x: number;
                    y: number;
                };
            };
            color: import("@tldraw/editor").TLDefaultColorStyle;
            dash: import("@tldraw/editor").TLDefaultDashStyle;
            size: import("@tldraw/editor").TLDefaultSizeStyle;
            spline: import("@tldraw/editor").TLLineShapeSplineStyle;
            scale: number;
        };
        type: "line";
        x: number;
        y: number;
        rotation: number;
        index: import("@tldraw/editor").IndexKey;
        parentId: import("@tldraw/editor").TLParentId;
        isLocked: boolean;
        opacity: import("@tldraw/editor").TLOpacityType;
        meta: import("@tldraw/editor").JsonObject;
        id: import("@tldraw/editor").TLShapeId;
        typeName: "shape";
    };
    onHandleDragStart(shape: TLLineShape, { handle }: TLHandleDragInfo<TLLineShape>): {
        props: {
            points: {
                [x: string]: TLLineShapePoint | {
                    id: import("@tldraw/editor").IndexKey;
                    index: import("@tldraw/editor").IndexKey;
                    x: number;
                    y: number;
                };
            };
            color: import("@tldraw/editor").TLDefaultColorStyle;
            dash: import("@tldraw/editor").TLDefaultDashStyle;
            size: import("@tldraw/editor").TLDefaultSizeStyle;
            spline: import("@tldraw/editor").TLLineShapeSplineStyle;
            scale: number;
        };
        type: "line";
        x: number;
        y: number;
        rotation: number;
        index: import("@tldraw/editor").IndexKey;
        parentId: import("@tldraw/editor").TLParentId;
        isLocked: boolean;
        opacity: import("@tldraw/editor").TLOpacityType;
        meta: import("@tldraw/editor").JsonObject;
        id: import("@tldraw/editor").TLShapeId;
        typeName: "shape";
    } | undefined;
    component(shape: TLLineShape): import("react/jsx-runtime").JSX.Element;
    indicator(shape: TLLineShape): import("react/jsx-runtime").JSX.Element;
    toSvg(shape: TLLineShape): import("react/jsx-runtime").JSX.Element;
    getHandleSnapGeometry(shape: TLLineShape): HandleSnapGeometry;
    getInterpolatedProps(startShape: TLLineShape, endShape: TLLineShape, t: number): TLLineShape['props'];
}
//# sourceMappingURL=LineShapeUtil.d.ts.map