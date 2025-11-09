import z from 'zod';
export declare const ReviewActionSchema: z.ZodObject<{
    _type: z.ZodLiteral<"review">;
    intent: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    w: z.ZodNumber;
    h: z.ZodNumber;
}, z.core.$strip>;
export type ReviewAction = z.infer<typeof ReviewActionSchema>;
//# sourceMappingURL=ReviewActionSchema.d.ts.map