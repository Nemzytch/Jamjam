import '@tiptap/extension-text-style';
import { Extension } from '@tiptap/core';
export interface FontSizeOptions {
    /**
     * A list of node names where the font size can be applied.
     * @default ['textStyle']
     * @example ['heading', 'paragraph']
     */
    types: string[];
}
declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        fontSize: {
            /**
             * Set the font size
             * @param fontSize The font size
             * @example editor.commands.setFontSize('32px')
             */
            setFontSize(fontSize: string): ReturnType;
            /**
             * Unset the font size
             * @example editor.commands.unsetFontSize()
             */
            unsetFontSize(): ReturnType;
        };
    }
}
/**
 * This extension allows you to set a font size for text.
 */
export declare const FontSize: Extension<FontSizeOptions, any>;
//# sourceMappingURL=FontSizeExtension.d.ts.map