import z from 'zod';
export declare const FlyToBoundsActionSchema: z.ZodObject<{
    _type: z.ZodLiteral<"fly-to-bounds">;
    intent: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    w: z.ZodNumber;
    h: z.ZodNumber;
}, z.core.$strip>;
export type FlyToBoundsAction = z.infer<typeof FlyToBoundsActionSchema>;
//# sourceMappingURL=FlyToBoundsActionSchema.d.ts.map