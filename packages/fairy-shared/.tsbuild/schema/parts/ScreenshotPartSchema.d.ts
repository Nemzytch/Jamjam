import z from 'zod';
export type ScreenshotPart = z.infer<typeof ScreenshotPartSchema>;
export declare const ScreenshotPartSchema: z.ZodObject<{
    type: z.ZodLiteral<"screenshot">;
    screenshot: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
//# sourceMappingURL=ScreenshotPartSchema.d.ts.map