import z from 'zod';
export declare const TodoListActionSchema: z.ZodObject<{
    _type: z.ZodLiteral<"update-todo-list">;
    id: z.ZodNumber;
    status: z.ZodEnum<{
        todo: "todo";
        "in-progress": "in-progress";
        done: "done";
    }>;
    text: z.ZodString;
}, z.core.$strip>;
export type TodoListAction = z.infer<typeof TodoListActionSchema>;
//# sourceMappingURL=TodoListActionSchema.d.ts.map