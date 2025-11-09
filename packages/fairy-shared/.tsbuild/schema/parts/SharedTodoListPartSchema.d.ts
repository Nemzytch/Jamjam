import z from 'zod';
export type SharedTodoListPart = z.infer<typeof SharedTodoListPartSchema>;
export declare const SharedTodoListPartSchema: z.ZodObject<{
    type: z.ZodLiteral<"sharedTodoList">;
    items: z.ZodArray<z.ZodObject<{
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
    }, z.core.$strip>>;
}, z.core.$strip>;
//# sourceMappingURL=SharedTodoListPartSchema.d.ts.map