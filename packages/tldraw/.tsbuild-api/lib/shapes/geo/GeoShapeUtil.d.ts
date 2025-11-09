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
        props: {
            growY: number;
            h: number;
            w: number;
        };
        x: number;
        y: number;
    };
    onBeforeCreate(shape: TLGeoShape): {
        id: import("@tldraw/editor").TLShapeId;
        index: import("@tldraw/editor").IndexKey;
        isLocked: boolean;
        meta: import("@tldraw/editor").JsonObject;
        opacity: import("@tldraw/editor").TLOpacityType;
        parentId: import("@tldraw/editor").TLParentId;
        props: {
            align: import("@tldraw/editor").TLDefaultHorizontalAlignStyle;
            color: import("@tldraw/editor").TLDefaultColorStyle;
            dash: import("@tldraw/editor").TLDefaultDashStyle;
            fill: import("@tldraw/editor").TLDefaultFillStyle;
            font: import("@tldraw/editor").TLDefaultFontStyle;
            geo: import("@tldraw/editor").TLGeoShapeGeoStyle;
            growY: number;
            h: number;
            labelColor: import("@tldraw/editor").TLDefaultColorStyle;
            richText: import("@tldraw/editor").TLRichText;
            scale: number;
            size: import("@tldraw/editor").TLDefaultSizeStyle;
            url: string;
            verticalAlign: import("@tldraw/editor").TLDefaultVerticalAlignStyle;
            w: number;
        };
        rotation: number;
        type: "geo";
        typeName: "shape";
        x: number;
        y: number;
    } | undefined;
    onBeforeUpdate(prev: TLGeoShape, next: TLGeoShape): {
        id: import("@tldraw/editor").TLShapeId;
        index: import("@tldraw/editor").IndexKey;
        isLocked: boolean;
        meta: import("@tldraw/editor").JsonObject;
        opacity: import("@tldraw/editor").TLOpacityType;
        parentId: import("@tldraw/editor").TLParentId;
        props: {
            align: import("@tldraw/editor").TLDefaultHorizontalAlignStyle;
            color: import("@tldraw/editor").TLDefaultColorStyle;
            dash: import("@tldraw/editor").TLDefaultDashStyle;
            fill: import("@tldraw/editor").TLDefaultFillStyle;
            font: import("@tldraw/editor").TLDefaultFontStyle;
            geo: import("@tldraw/editor").TLGeoShapeGeoStyle;
            growY: number;
            h: number;
            labelColor: import("@tldraw/editor").TLDefaultColorStyle;
            richText: import("@tldraw/editor").TLRichText;
            scale: number;
            size: import("@tldraw/editor").TLDefaultSizeStyle;
            url: string;
            verticalAlign: import("@tldraw/editor").TLDefaultVerticalAlignStyle;
            w: number;
        };
        rotation: number;
        type: "geo";
        typeName: "shape";
        x: number;
        y: number;
    } | undefined;
    onDoubleClick(shape: TLGeoShape): {
        id: import("@tldraw/editor").TLShapeId;
        index: import("@tldraw/editor").IndexKey;
        isLocked: boolean;
        meta: import("@tldraw/editor").JsonObject;
        opacity: import("@tldraw/editor").TLOpacityType;
        parentId: import("@tldraw/editor").TLParentId;
        props: {
            geo: "check-box";
        };
        rotation: number;
        type: "geo";
        typeName: "shape";
        x: number;
        y: number;
    } | {
        id: import("@tldraw/editor").TLShapeId;
        index: import("@tldraw/editor").IndexKey;
        isLocked: boolean;
        meta: import("@tldraw/editor").JsonObject;
        opacity: import("@tldraw/editor").TLOpacityType;
        parentId: import("@tldraw/editor").TLParentId;
        props: {
            geo: "rectangle";
        };
        rotation: number;
        type: "geo";
        typeName: "shape";
        x: number;
        y: number;
    } | undefined;
    getInterpolatedProps(startShape: TLGeoShape, endShape: TLGeoShape, t: number): TLGeoShapeProps;
}
//# sourceMappingURL=GeoShapeUtil.d.ts.map