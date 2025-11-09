import { TLDefaultFillStyle } from 'tldraw';
import z from 'zod';
export declare const SimpleFillSchema: z.ZodEnum<{
    none: "none";
    tint: "tint";
    background: "background";
    solid: "solid";
    pattern: "pattern";
}>;
export type SimpleFill = z.infer<typeof SimpleFillSchema>;
export declare function convertSimpleFillToTldrawFill(fill: SimpleFill): TLDefaultFillStyle;
export declare function convertTldrawFillToSimpleFill(fill: TLDefaultFillStyle): SimpleFill;
//# sourceMappingURL=SimpleFill.d.ts.map