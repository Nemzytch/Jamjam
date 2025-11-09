import z from 'zod';
export declare const MoveActionSchema: z.ZodObject<{
    _type: z.ZodLiteral<"move">;
    intent: z.ZodString;
    shapeId: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
}, z.core.$strip>;
export type MoveAction = z.infer<typeof MoveActionSchema>;
//# sourceMappingURL=MoveActionSchema.d.ts.map