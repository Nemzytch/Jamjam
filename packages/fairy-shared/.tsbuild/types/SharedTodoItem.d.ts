import z from 'zod';
export declare const SharedTodoItemSchema: z.ZodObject<{
    id: z.ZodNumber;
    text: z.ZodString;
    status: z.ZodEnum<{
        todo: "todo";
        "in-progress": "in-progress";
        done: "done";
    }>;
    claimedById: z.ZodOptional<z.ZodString>;
    x: z.ZodOptional<z.ZodNumber>;
    y: z.ZodOptional<z.ZodNumber>;
    projectId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type SharedTodoItem = z.infer<typeof SharedTodoItemSchema>;
//# sourceMappingURL=SharedTodoItem.d.ts.map