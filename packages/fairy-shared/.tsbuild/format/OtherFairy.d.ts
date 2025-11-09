import z from 'zod';
export declare const VecModelSchema: z.ZodObject<{
    x: z.ZodNumber;
    y: z.ZodNumber;
}, z.core.$strip>;
export declare const OtherFairySchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    position: z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>;
    isGenerating: z.ZodBoolean;
    bounds: z.ZodNullable<z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
        w: z.ZodNumber;
        h: z.ZodNumber;
    }, z.core.$strip>>;
    personality: z.ZodString;
    currentProjectId: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type OtherFairy = z.infer<typeof OtherFairySchema>;
//# sourceMappingURL=OtherFairy.d.ts.map