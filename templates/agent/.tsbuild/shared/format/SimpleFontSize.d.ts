import { FONT_SIZES } from 'tldraw';
import { z } from 'zod';
export declare const SimpleFontSize: z.ZodNumber;
/**
 * Calculates the closest predefined font size and scale combination to achieve a target font size
 * @param targetFontSize - The desired font size in pixels
 * @returns An object containing the closest predefined font size key and the scale factor
 */
export declare function convertSimpleFontSizeToTldrawFontSizeAndScale(targetFontSize: number): {
    textSize: "m" | "s" | "l" | "xl";
    scale: number;
};
/**
 * Converts a tldraw font size and scale to a simple font size
 * @param textSize - The tldraw font size
 * @param scale - The tldraw scale
 * @returns The simple font size
 */
export declare function convertTldrawFontSizeAndScaleToSimpleFontSize(textSize: keyof typeof FONT_SIZES, scale: number): number;
//# sourceMappingURL=SimpleFontSize.d.ts.map