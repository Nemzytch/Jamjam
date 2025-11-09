import z from 'zod';
export declare const TodoItemSchema: z.ZodObject<{
    id: z.ZodNumber;
    text: z.ZodString;
    status: z.ZodEnum<{
        todo: "todo";
        "in-progress": "in-progress";
        done: "done";
    }>;
}, z.core.$strip>;
export type TodoItem = z.infer<typeof TodoItemSchema>;
//# sourceMappingURL=TodoItem.d.ts.map