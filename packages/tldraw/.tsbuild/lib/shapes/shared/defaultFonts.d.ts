import { TLFontFace } from '@tldraw/editor';
/** @public */
export interface TLDefaultFont {
    normal: {
        normal: TLFontFace;
        bold: TLFontFace;
    };
    italic: {
        normal: TLFontFace;
        bold: TLFontFace;
    };
}
/** @public */
export interface TLDefaultFonts {
    tldraw_draw: TLDefaultFont;
    tldraw_sans: TLDefaultFont;
    tldraw_serif: TLDefaultFont;
    tldraw_mono: TLDefaultFont;
}
/** @public */
export declare const DefaultFontFaces: TLDefaultFonts;
/** @public */
export declare const allDefaultFontFaces: TLFontFace[];
//# sourceMappingURL=defaultFonts.d.ts.map