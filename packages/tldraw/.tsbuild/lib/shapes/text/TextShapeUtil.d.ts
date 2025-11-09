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
        width: number;
        height: number;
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
        x: number;
        y: number;
        props: {
            scale: number;
        };
        id: TLShapeId;
        type: "text";
    } | {
        id: TLShapeId;
        type: "text";
        x: number;
        y: number;
        props: {
            w: number;
            autoSize: boolean;
        };
    };
    onEditEnd(shape: TLTextShape): void;
    onBeforeUpdate(prev: TLTextShape, next: TLTextShape): {
        x: number;
        y: number;
        props: {
            w: number;
            color: import("@tldraw/editor").TLDefaultColorStyle;
            size: import("@tldraw/editor").TLDefaultSizeStyle;
            font: import("@tldraw/editor").TLDefaultFontStyle;
            textAlign: import("@tldraw/editor").TLDefaultTextAlignStyle;
            richText: import("@tldraw/editor").TLRichText;
            scale: number;
            autoSize: boolean;
        };
        type: "text";
        rotation: number;
        index: import("@tldraw/editor").IndexKey;
        parentId: import("@tldraw/editor").TLParentId;
        isLocked: boolean;
        opacity: import("@tldraw/editor").TLOpacityType;
        meta: import("@tldraw/editor").JsonObject;
        id: TLShapeId;
        typeName: "shape";
    } | undefined;
}
//# sourceMappingURL=TextShapeUtil.d.ts.map