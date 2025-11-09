import { Rectangle2d, ShapeUtil, SvgExportContext, TLGeometryOpts, TLResizeInfo, TLShapeId, TLTextShape } from '@tldraw/editor';
/** @public */
export interface TextShapeOptions {
    /** How much addition padding should be added to the horizontal geometry of the shape when binding to an arrow? */
    extraArrowHorizontalPadding: number;
}
/** @public */
export declare class TextShapeUtil extends ShapeUtil<TLTextShape> {
    static type: "text";
    static props: import("@tldraw/editor").RecordProps<TLTextShape>;
    static migrations: import("@tldraw/editor").TLPropsMigrations;
    options: TextShapeOptions;
    getDefaultProps(): TLTextShape['props'];
    getMinDimensions(shape: TLTextShape): {
        height: number;
        width: number;
    };
    getGeometry(shape: TLTextShape, opts: TLGeometryOpts): Rectangle2d;
    getFontFaces(shape: TLTextShape): import("@tldraw/editor").TLFontFace[];
    getText(shape: TLTextShape): string;
    canEdit(): boolean;
    isAspectRatioLocked(): boolean;
    component(shape: TLTextShape): import("react/jsx-runtime").JSX.Element;
    indicator(shape: TLTextShape): import("react/jsx-runtime").JSX.Element | null;
    toSvg(shape: TLTextShape, ctx: SvgExportContext): import("react/jsx-runtime").JSX.Element;
    onResize(shape: TLTextShape, info: TLResizeInfo<TLTextShape>): {
        id: TLShapeId;
        props: {
            autoSize: boolean;
            w: number;
        };
        type: "text";
        x: number;
        y: number;
    } | {
        id: TLShapeId;
        props: {
            scale: number;
        };
        type: "text";
        x: number;
        y: number;
    };
    onEditEnd(shape: TLTextShape): void;
    onBeforeUpdate(prev: TLTextShape, next: TLTextShape): {
        id: TLShapeId;
        index: import("@tldraw/editor").IndexKey;
        isLocked: boolean;
        meta: import("@tldraw/editor").JsonObject;
        opacity: import("@tldraw/editor").TLOpacityType;
        parentId: import("@tldraw/editor").TLParentId;
        props: {
            autoSize: boolean;
            color: import("@tldraw/editor").TLDefaultColorStyle;
            font: import("@tldraw/editor").TLDefaultFontStyle;
            richText: import("@tldraw/editor").TLRichText;
            scale: number;
            size: import("@tldraw/editor").TLDefaultSizeStyle;
            textAlign: import("@tldraw/editor").TLDefaultTextAlignStyle;
            w: number;
        };
        rotation: number;
        type: "text";
        typeName: "shape";
        x: number;
        y: number;
    } | undefined;
}
//# sourceMappingURL=TextShapeUtil.d.ts.map