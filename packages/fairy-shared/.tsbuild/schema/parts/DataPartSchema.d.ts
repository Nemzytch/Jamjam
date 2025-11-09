import { JsonValue } from 'tldraw';
import z from 'zod';
export type DataPart = z.infer<typeof DataPartSchema>;
export declare const DataPartSchema: z.ZodObject<{
    type: z.ZodLiteral<"data">;
    data: z.ZodArray<z.ZodType<JsonValue, unknown, z.core.$ZodTypeInternals<JsonValue, unknown>>>;
}, z.core.$strip>;
//# sourceMappingURL=DataPartSchema.d.ts.map