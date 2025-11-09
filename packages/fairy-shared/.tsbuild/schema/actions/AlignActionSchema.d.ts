import z from 'zod';
export declare const AlignActionSchema: z.ZodObject<{
    _type: z.ZodLiteral<"align">;
    alignment: z.ZodEnum<{
        top: "top";
        bottom: "bottom";
        left: "left";
        right: "right";
        "center-horizontal": "center-horizontal";
        "center-vertical": "center-vertical";
    }>;
    gap: z.ZodNumber;
    intent: z.ZodString;
    shapeIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type AlignAction = z.infer<typeof AlignActionSchema>;
//# sourceMappingURL=AlignActionSchema.d.ts.map