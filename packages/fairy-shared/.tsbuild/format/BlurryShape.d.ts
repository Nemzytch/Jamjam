import z from 'zod';
export declare const BlurryShapeSchema: z.ZodObject<{
    shapeId: z.ZodString;
    text: z.ZodOptional<z.ZodString>;
    type: z.ZodUnion<z.ZodLiteral<"rectangle" | "ellipse" | "triangle" | "diamond" | "hexagon" | "pill" | "cloud" | "x-box" | "check-box" | "heart" | "pentagon" | "octagon" | "star" | "parallelogram-right" | "parallelogram-left" | "trapezoid" | "fat-arrow-right" | "fat-arrow-left" | "fat-arrow-up" | "fat-arrow-down" | "note" | "text" | "line" | "arrow" | "draw" | "unknown">[]>;
    x: z.ZodNumber;
    y: z.ZodNumber;
    w: z.ZodNumber;
    h: z.ZodNumber;
}, z.core.$strip>;
export type BlurryShape = z.infer<typeof BlurryShapeSchema>;
//# sourceMappingURL=BlurryShape.d.ts.map