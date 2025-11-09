import z from 'zod';
export declare const PenActionSchema: z.ZodObject<{
    _type: z.ZodLiteral<"pen">;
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
    closed: z.ZodBoolean;
    fill: z.ZodEnum<{
        none: "none";
        tint: "tint";
        background: "background";
        solid: "solid";
        pattern: "pattern";
    }>;
    intent: z.ZodString;
    points: z.ZodArray<z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>>;
    style: z.ZodEnum<{
        smooth: "smooth";
        straight: "straight";
    }>;
}, z.core.$strip>;
export type PenAction = z.infer<typeof PenActionSchema>;
//# sourceMappingURL=PenActionSchema.d.ts.map