import z from 'zod';
export declare const DistributeActionSchema: z.ZodObject<{
    _type: z.ZodLiteral<"distribute">;
    direction: z.ZodEnum<{
        horizontal: "horizontal";
        vertical: "vertical";
    }>;
    intent: z.ZodString;
    shapeIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type DistributeAction = z.infer<typeof DistributeActionSchema>;
//# sourceMappingURL=DistributeActionSchema.d.ts.map