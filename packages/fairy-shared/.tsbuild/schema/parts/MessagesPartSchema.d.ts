import z from 'zod';
export type MessagesPart = z.infer<typeof MessagesPartSchema>;
export declare const MessagesPartSchema: z.ZodObject<{
    type: z.ZodLiteral<"messages">;
    messages: z.ZodArray<z.ZodString>;
    requestType: z.ZodEnum<{
        todo: "todo";
        user: "user";
        schedule: "schedule";
    }>;
}, z.core.$strip>;
//# sourceMappingURL=MessagesPartSchema.d.ts.map