import z from 'zod';
export declare const StartProjectActionSchema: z.ZodObject<{
    _type: z.ZodLiteral<"start-project">;
    projectName: z.ZodString;
    projectDescription: z.ZodString;
    projectColor: z.ZodEnum<{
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
    projectMemberIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type StartProjectAction = z.infer<typeof StartProjectActionSchema>;
//# sourceMappingURL=StartProjectActionSchema.d.ts.map