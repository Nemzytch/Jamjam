import z from 'zod';
export type ChatHistoryPart = z.infer<typeof ChatHistoryPartSchema>;
export declare const ChatHistoryPartSchema: z.ZodObject<{
    type: z.ZodLiteral<"chatHistory">;
    items: z.ZodNullable<z.ZodArray<z.ZodAny>>;
}, z.core.$strip>;
//# sourceMappingURL=ChatHistoryPartSchema.d.ts.map