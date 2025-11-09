import z from 'zod';
export type ViewportBoundsPart = z.infer<typeof ViewportBoundsPartSchema>;
export declare const ViewportBoundsPartSchema: z.ZodObject<{
    type: z.ZodLiteral<"viewportBounds">;
    userBounds: z.ZodNullable<z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
        w: z.ZodNumber;
        h: z.ZodNumber;
    }, z.core.$strip>>;
    agentBounds: z.ZodNullable<z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
        w: z.ZodNumber;
        h: z.ZodNumber;
    }, z.core.$strip>>;
}, z.core.$strip>;
//# sourceMappingURL=ViewportBoundsPartSchema.d.ts.map