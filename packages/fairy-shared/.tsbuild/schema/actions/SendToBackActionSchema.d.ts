import z from 'zod';
export declare const SendToBackActionSchema: z.ZodObject<{
    _type: z.ZodLiteral<"send-to-back">;
    intent: z.ZodString;
    shapeIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type SendToBackAction = z.infer<typeof SendToBackActionSchema>;
//# sourceMappingURL=SendToBackActionSchema.d.ts.map