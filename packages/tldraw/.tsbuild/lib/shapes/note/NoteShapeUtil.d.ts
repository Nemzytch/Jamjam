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
        x: number;
        y: number;
        props: {
            scale: number;
        };
    } | undefined;
    getText(shape: TLNoteShape): string;
    getFontFaces(shape: TLNoteShape): import("@tldraw/editor").TLFontFace[];
    component(shape: TLNoteShape): import("react/jsx-runtime").JSX.Element;
    indicator(shape: TLNoteShape): import("react/jsx-runtime").JSX.Element;
    toSvg(shape: TLNoteShape, ctx: SvgExportContext): import("react/jsx-runtime").JSX.Element;
    onBeforeCreate(next: TLNoteShape): {
        props: {
            growY: number;
            fontSizeAdjustment: number;
            color: import("@tldraw/editor").TLDefaultColorStyle;
            labelColor: import("@tldraw/editor").TLDefaultColorStyle;
            size: import("@tldraw/editor").TLDefaultSizeStyle;
            font: import("@tldraw/editor").TLDefaultFontStyle;
            align: import("@tldraw/editor").TLDefaultHorizontalAlignStyle;
            verticalAlign: import("@tldraw/editor").TLDefaultVerticalAlignStyle;
            url: string;
            richText: import("@tldraw/editor").TLRichText;
            scale: number;
        };
        type: "note";
        x: number;
        y: number;
        rotation: number;
        index: IndexKey;
        parentId: import("@tldraw/editor").TLParentId;
        isLocked: boolean;
        opacity: import("@tldraw/editor").TLOpacityType;
        meta: import("@tldraw/editor").JsonObject;
        id: TLShapeId;
        typeName: "shape";
    } | undefined;
    onBeforeUpdate(prev: TLNoteShape, next: TLNoteShape): {
        props: {
            growY: number;
            fontSizeAdjustment: number;
            color: import("@tldraw/editor").TLDefaultColorStyle;
            labelColor: import("@tldraw/editor").TLDefaultColorStyle;
            size: import("@tldraw/editor").TLDefaultSizeStyle;
            font: import("@tldraw/editor").TLDefaultFontStyle;
            align: import("@tldraw/editor").TLDefaultHorizontalAlignStyle;
            verticalAlign: import("@tldraw/editor").TLDefaultVerticalAlignStyle;
            url: string;
            richText: import("@tldraw/editor").TLRichText;
            scale: number;
        };
        type: "note";
        x: number;
        y: number;
        rotation: number;
        index: IndexKey;
        parentId: import("@tldraw/editor").TLParentId;
        isLocked: boolean;
        opacity: import("@tldraw/editor").TLOpacityType;
        meta: import("@tldraw/editor").JsonObject;
        id: TLShapeId;
        typeName: "shape";
    } | undefined;
    getInterpolatedProps(startShape: TLNoteShape, endShape: TLNoteShape, t: number): TLNoteShapeProps;
}
//# sourceMappingURL=NoteShapeUtil.d.ts.map