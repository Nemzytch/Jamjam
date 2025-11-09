import z from 'zod';
export type PeripheralShapesPart = z.infer<typeof PeripheralShapesPartSchema>;
export declare const PeripheralShapesPartSchema: z.ZodObject<{
    type: z.ZodLiteral<"peripheralShapes">;
    clusters: z.ZodNullable<z.ZodArray<z.ZodObject<{
        bounds: z.ZodObject<{
            x: z.ZodNumber;
            y: z.ZodNumber;
            w: z.ZodNumber;
            h: z.ZodNumber;
        }, z.core.$strip>;
        numberOfShapes: z.ZodNumber;
    }, z.core.$strip>>>;
}, z.core.$strip>;
//# sourceMappingURL=PeripheralShapesPartSchema.d.ts.map