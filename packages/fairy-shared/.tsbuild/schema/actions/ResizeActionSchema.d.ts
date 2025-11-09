import z from 'zod';
export declare const ResizeActionSchema: z.ZodObject<{
    _type: z.ZodLiteral<"resize">;
    intent: z.ZodString;
    originX: z.ZodNumber;
    originY: z.ZodNumber;
    scaleX: z.ZodNumber;
    scaleY: z.ZodNumber;
    shapeIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type ResizeAction = z.infer<typeof ResizeActionSchema>;
//# sourceMappingURL=ResizeActionSchema.d.ts.map