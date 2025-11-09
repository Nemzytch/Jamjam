import z from 'zod';
export declare const PlaceActionSchema: z.ZodObject<{
    _type: z.ZodLiteral<"place">;
    align: z.ZodEnum<{
        start: "start";
        end: "end";
        center: "center";
    }>;
    alignOffset: z.ZodNumber;
    intent: z.ZodString;
    referenceShapeId: z.ZodString;
    side: z.ZodEnum<{
        top: "top";
        bottom: "bottom";
        left: "left";
        right: "right";
    }>;
    sideOffset: z.ZodNumber;
    shapeId: z.ZodString;
}, z.core.$strip>;
export type PlaceAction = z.infer<typeof PlaceActionSchema>;
//# sourceMappingURL=PlaceActionSchema.d.ts.map