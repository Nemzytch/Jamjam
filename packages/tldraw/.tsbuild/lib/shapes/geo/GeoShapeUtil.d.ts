import { BaseBoxShapeUtil, Group2d, HandleSnapGeometry, SvgExportContext, TLGeoShape, TLGeoShapeProps, TLResizeInfo, TLShapeUtilCanvasSvgDef } from '@tldraw/editor';
/** @public */
export declare class GeoShapeUtil extends BaseBoxShapeUtil<TLGeoShape> {
    static type: "geo";
    static props: import("@tldraw/editor").RecordProps<TLGeoShape>;
    static migrations: import("@tldraw/editor").TLPropsMigrations;
    canEdit(): boolean;
    getDefaultProps(): TLGeoShape['props'];
    getGeometry(shape: TLGeoShape): Group2d;
    getHandleSnapGeometry(shape: TLGeoShape): HandleSnapGeometry;
    getText(shape: TLGeoShape): string;
    getFontFaces(shape: TLGeoShape): import("@tldraw/editor").TLFontFace[];
    component(shape: TLGeoShape): import("react/jsx-runtime").JSX.Element;
    indicator(shape: TLGeoShape): import("react/jsx-runtime").JSX.Element;
    toSvg(shape: TLGeoShape, ctx: SvgExportContext): import("react/jsx-runtime").JSX.Element;
    getCanvasSvgDefs(): TLShapeUtilCanvasSvgDef[];
    onResize(shape: TLGeoShape, { handle, newPoint, scaleX, scaleY, initialShape }: TLResizeInfo<TLGeoShape>): {
        x: number;
        y: number;
        props: {
            w: number;
            h: number;
            growY: number;
        };
    };
    onBeforeCreate(shape: TLGeoShape): {
        props: {
            growY: number;
            geo: import("@tldraw/editor").TLGeoShapeGeoStyle;
            dash: import("@tldraw/editor").TLDefaultDashStyle;
            url: string;
            w: number;
            h: number;
            scale: number;
            labelColor: import("@tldraw/editor").TLDefaultColorStyle;
            color: import("@tldraw/editor").TLDefaultColorStyle;
            fill: import("@tldraw/editor").TLDefaultFillStyle;
            size: import("@tldraw/editor").TLDefaultSizeStyle;
            font: import("@tldraw/editor").TLDefaultFontStyle;
            align: import("@tldraw/editor").TLDefaultHorizontalAlignStyle;
            verticalAlign: import("@tldraw/editor").TLDefaultVerticalAlignStyle;
            richText: import("@tldraw/editor").TLRichText;
        };
        type: "geo";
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
    onBeforeUpdate(prev: TLGeoShape, next: TLGeoShape): {
        props: {
            growY: number;
            geo: import("@tldraw/editor").TLGeoShapeGeoStyle;
            dash: import("@tldraw/editor").TLDefaultDashStyle;
            url: string;
            w: number;
            h: number;
            scale: number;
            labelColor: import("@tldraw/editor").TLDefaultColorStyle;
            color: import("@tldraw/editor").TLDefaultColorStyle;
            fill: import("@tldraw/editor").TLDefaultFillStyle;
            size: import("@tldraw/editor").TLDefaultSizeStyle;
            font: import("@tldraw/editor").TLDefaultFontStyle;
            align: import("@tldraw/editor").TLDefaultHorizontalAlignStyle;
            verticalAlign: import("@tldraw/editor").TLDefaultVerticalAlignStyle;
            richText: import("@tldraw/editor").TLRichText;
        };
        type: "geo";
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
    onDoubleClick(shape: TLGeoShape): {
        props: {
            geo: "check-box";
        };
        type: "geo";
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
    } | {
        props: {
            geo: "rectangle";
        };
        type: "geo";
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
    getInterpolatedProps(startShape: TLGeoShape, endShape: TLGeoShape, t: number): TLGeoShapeProps;
}
//# sourceMappingURL=GeoShapeUtil.d.ts.map