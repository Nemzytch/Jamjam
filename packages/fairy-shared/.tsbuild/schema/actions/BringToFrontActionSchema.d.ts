import z from 'zod';
export declare const BringToFrontActionSchema: z.ZodObject<{
    _type: z.ZodLiteral<"bring-to-front">;
    intent: z.ZodString;
    shapeIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type BringToFrontAction = z.infer<typeof BringToFrontActionSchema>;
//# sourceMappingURL=BringToFrontActionSchema.d.ts.map