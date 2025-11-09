import z from 'zod';
export declare const MessageActionSchema: z.ZodObject<{
    _type: z.ZodLiteral<"message">;
    text: z.ZodString;
}, z.core.$strip>;
export type MessageAction = z.infer<typeof MessageActionSchema>;
//# sourceMappingURL=MessageActionSchema.d.ts.map