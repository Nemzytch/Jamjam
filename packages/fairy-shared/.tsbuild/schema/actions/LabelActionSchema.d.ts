import z from 'zod';
export declare const LabelActionSchema: z.ZodObject<{
    _type: z.ZodLiteral<"label">;
    intent: z.ZodString;
    shapeId: z.ZodString;
    text: z.ZodString;
}, z.core.$strip>;
export type LabelAction = z.infer<typeof LabelActionSchema>;
//# sourceMappingURL=LabelActionSchema.d.ts.map