import z from 'zod';
export declare const FocusColorSchema: z.ZodEnum<{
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
export type FocusColor = z.infer<typeof FocusColorSchema>;
export declare function asColor(color: string): FocusColor;
//# sourceMappingURL=FocusColor.d.ts.map