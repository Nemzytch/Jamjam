import z from 'zod';
export declare const AssignTodoItemActionSchema: z.ZodObject<{
    _type: z.ZodLiteral<"assign-todo-item">;
    otherFairyId: z.ZodString;
    todoItemIds: z.ZodArray<z.ZodNumber>;
}, z.core.$strip>;
export type AssignTodoItemAction = z.infer<typeof AssignTodoItemActionSchema>;
//# sourceMappingURL=AssignTodoItemActionSchema.d.ts.map