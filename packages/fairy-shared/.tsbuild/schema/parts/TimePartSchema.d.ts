import z from 'zod';
export type TimePart = z.infer<typeof TimePartSchema>;
export declare const TimePartSchema: z.ZodObject<{
    type: z.ZodLiteral<"time">;
    time: z.ZodString;
}, z.core.$strip>;
//# sourceMappingURL=TimePartSchema.d.ts.map