import z from 'zod';
export declare const DeleteActionSchema: z.ZodObject<{
    _type: z.ZodLiteral<"delete">;
    intent: z.ZodString;
    shapeId: z.ZodString;
}, z.core.$strip>;
export type DeleteAction = z.infer<typeof DeleteActionSchema>;
//# sourceMappingURL=DeleteActionSchema.d.ts.map