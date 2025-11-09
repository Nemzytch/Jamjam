import { TLDefaultFillStyle } from '@tldraw/editor';
import z from 'zod';
export declare const FocusFillSchema: z.ZodEnum<{
    none: "none";
    tint: "tint";
    background: "background";
    solid: "solid";
    pattern: "pattern";
}>;
export type FocusFill = z.infer<typeof FocusFillSchema>;
export declare function convertFocusFillToTldrawFill(fill: FocusFill): TLDefaultFillStyle;
export declare function convertTldrawFillToFocusFill(fill: TLDefaultFillStyle): FocusFill;
//# sourceMappingURL=FocusFill.d.ts.map