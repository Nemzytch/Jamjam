import z from 'zod';
export declare const RotateActionSchema: z.ZodObject<{
    _type: z.ZodLiteral<"rotate">;
    centerY: z.ZodNumber;
    degrees: z.ZodNumber;
    intent: z.ZodString;
    originX: z.ZodNumber;
    originY: z.ZodNumber;
    shapeIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type RotateAction = z.infer<typeof RotateActionSchema>;
//# sourceMappingURL=RotateActionSchema.d.ts.map