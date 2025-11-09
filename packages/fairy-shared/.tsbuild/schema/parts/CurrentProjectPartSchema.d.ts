import z from 'zod';
export type CurrentProjectPart = z.infer<typeof CurrentProjectPartSchema>;
export declare const CurrentProjectPartSchema: z.ZodObject<{
    type: z.ZodLiteral<"currentProject">;
    project: z.ZodNullable<z.ZodObject<{
        id: z.ZodString;
        orchestratorId: z.ZodString;
        name: z.ZodString;
        description: z.ZodString;
        color: z.ZodEnum<{
            red: "red";
            "light-red": "light-red";
            green: "green";
            "light-green": "light-green";
            blue: "blue";
            "light-blue": "light-blue";
            orange: "orange";
            yellow: "yellow";
            black: "black";
            violet: "violet";
            "light-violet": "light-violet";
            grey: "grey";
            white: "white";
        }>;
        memberIds: z.ZodArray<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>;
//# sourceMappingURL=CurrentProjectPartSchema.d.ts.map