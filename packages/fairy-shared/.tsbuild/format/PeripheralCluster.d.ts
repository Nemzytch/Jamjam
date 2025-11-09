import z from 'zod';
export declare const BoxModelSchema: z.ZodObject<{
    x: z.ZodNumber;
    y: z.ZodNumber;
    w: z.ZodNumber;
    h: z.ZodNumber;
}, z.core.$strip>;
export declare const PeripheralClusterSchema: z.ZodObject<{
    bounds: z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
        w: z.ZodNumber;
        h: z.ZodNumber;
    }, z.core.$strip>;
    numberOfShapes: z.ZodNumber;
}, z.core.$strip>;
export type PeripheralCluster = z.infer<typeof PeripheralClusterSchema>;
//# sourceMappingURL=PeripheralCluster.d.ts.map