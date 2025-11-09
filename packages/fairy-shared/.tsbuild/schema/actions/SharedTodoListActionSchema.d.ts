import z from 'zod';
export declare const SharedTodoListActionSchema: z.ZodObject<{
    _type: z.ZodLiteral<"update-todo-list">;
    id: z.ZodNumber;
    status: z.ZodEnum<{
        todo: "todo";
        "in-progress": "in-progress";
        done: "done";
    }>;
    text: z.ZodString;
    claimedById: z.ZodOptional<z.ZodString>;
    x: z.ZodOptional<z.ZodNumber>;
    y: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export type SharedTodoListAction = z.infer<typeof SharedTodoListActionSchema>;
//# sourceMappingURL=SharedTodoListActionSchema.d.ts.map