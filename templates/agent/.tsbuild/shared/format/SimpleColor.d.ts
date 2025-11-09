import z from 'zod';
export declare const SimpleColor: z.ZodEnum<{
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
export type ISimpleColor = z.infer<typeof SimpleColor>;
export declare function asColor(color: string): ISimpleColor;
//# sourceMappingURL=SimpleColor.d.ts.map