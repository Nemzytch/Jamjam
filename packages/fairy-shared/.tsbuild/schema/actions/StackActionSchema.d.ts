import z from 'zod';
export declare const StackActionSchema: z.ZodObject<{
    _type: z.ZodLiteral<"stack">;
    direction: z.ZodEnum<{
        horizontal: "horizontal";
        vertical: "vertical";
    }>;
    gap: z.ZodNumber;
    intent: z.ZodString;
    shapeIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type StackAction = z.infer<typeof StackActionSchema>;
//# sourceMappingURL=StackActionSchema.d.ts.map