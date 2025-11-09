import z from 'zod';
export type TodoListPart = z.infer<typeof TodoListPartSchema>;
export declare const TodoListPartSchema: z.ZodObject<{
    type: z.ZodLiteral<"todoList">;
    items: z.ZodArray<z.ZodObject<{
        id: z.ZodNumber;
        text: z.ZodString;
        status: z.ZodEnum<{
            todo: "todo";
            "in-progress": "in-progress";
            done: "done";
        }>;
    }, z.core.$strip>>;
}, z.core.$strip>;
//# sourceMappingURL=TodoListPartSchema.d.ts.map