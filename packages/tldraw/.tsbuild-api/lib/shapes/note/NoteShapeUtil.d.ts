import { Group2d, IndexKey, ShapeUtil, SvgExportContext, TLHandle, TLNoteShape, TLNoteShapeProps, TLResizeInfo, TLShapeId } from '@tldraw/editor';
/** @public */
export interface NoteShapeOptions {
    /**
     * How should the note shape resize? By default it does not resize (except automatically based on its text content),
     * but you can set it to be user-resizable using scale.
     */
    resizeMode: 'none' | 'scale';
}
/** @public */
export declare class NoteShapeUtil extends ShapeUtil<TLNoteShape> {
    static type: "note";
    static props: import("@tldraw/editor").RecordProps<TLNoteShape>;
    static migrations: import("@tldraw/editor").TLPropsMigrations;
    options: NoteShapeOptions;
    canEdit(): boolean;
    hideResizeHandles(): boolean;
    isAspectRatioLocked(): boolean;
    hideSelectionBoundsFg(): boolean;
    getDefaultProps(): TLNoteShape['props'];
    getGeometry(shape: TLNoteShape): Group2d;
    getHandles(shape: TLNoteShape): TLHandle[];
    onResize(shape: any, info: TLResizeInfo<any>): {
        props: {
            scale: number;
        };
        x: number;
        y: number;
    } | undefined;
    getText(shape: TLNoteShape): string;
    getFontFaces(shape: TLNoteShape): import("@tldraw/editor").TLFontFace[];
    component(shape: TLNoteShape): import("react/jsx-runtime").JSX.Element;
    indicator(shape: TLNoteShape): import("react/jsx-runtime").JSX.Element;
    toSvg(shape: TLNoteShape, ctx: SvgExportContext): import("react/jsx-runtime").JSX.Element;
    onBeforeCreate(next: TLNoteShape): {
        id: TLShapeId;
        index: IndexKey;
        isLocked: boolean;
        meta: import("@tldraw/editor").JsonObject;
        opacity: import("@tldraw/editor").TLOpacityType;
        parentId: import("@tldraw/editor").TLParentId;
        props: {
            align: import("@tldraw/editor").TLDefaultHorizontalAlignStyle;
            color: import("@tldraw/editor").TLDefaultColorStyle;
            font: import("@tldraw/editor").TLDefaultFontStyle;
            fontSizeAdjustment: number;
            growY: number;
            labelColor: import("@tldraw/editor").TLDefaultColorStyle;
            richText: import("@tldraw/editor").TLRichText;
            scale: number;
            size: import("@tldraw/editor").TLDefaultSizeStyle;
            url: string;
            verticalAlign: import("@tldraw/editor").TLDefaultVerticalAlignStyle;
        };
        rotation: number;
        type: "note";
        typeName: "shape";
        x: number;
        y: number;
    } | undefined;
    onBeforeUpdate(prev: TLNoteShape, next: TLNoteShape): {
        id: TLShapeId;
        index: IndexKey;
        isLocked: boolean;
        meta: import("@tldraw/editor").JsonObject;
        opacity: import("@tldraw/editor").TLOpacityType;
        parentId: import("@tldraw/editor").TLParentId;
        props: {
            align: import("@tldraw/editor").TLDefaultHorizontalAlignStyle;
            color: import("@tldraw/editor").TLDefaultColorStyle;
            font: import("@tldraw/editor").TLDefaultFontStyle;
            fontSizeAdjustment: number;
            growY: number;
            labelColor: import("@tldraw/editor").TLDefaultColorStyle;
            richText: import("@tldraw/editor").TLRichText;
            scale: number;
            size: import("@tldraw/editor").TLDefaultSizeStyle;
            url: string;
            verticalAlign: import("@tldraw/editor").TLDefaultVerticalAlignStyle;
        };
        rotation: number;
        type: "note";
        typeName: "shape";
        x: number;
        y: number;
    } | undefined;
    getInterpolatedProps(startShape: TLNoteShape, endShape: TLNoteShape, t: number): TLNoteShapeProps;
}
//# sourceMappingURL=NoteShapeUtil.d.ts.map