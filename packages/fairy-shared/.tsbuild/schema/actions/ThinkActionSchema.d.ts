import z from 'zod';
export declare const ThinkActionSchema: z.ZodObject<{
    _type: z.ZodLiteral<"think">;
    text: z.ZodString;
}, z.core.$strip>;
export type ThinkAction = z.infer<typeof ThinkActionSchema>;
//# sourceMappingURL=ThinkActionSchema.d.ts.map