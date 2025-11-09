import z from 'zod';
export declare const CountryInfoActionSchema: z.ZodObject<{
    _type: z.ZodLiteral<"country-info">;
    code: z.ZodString;
}, z.core.$strip>;
export type CountryInfoAction = z.infer<typeof CountryInfoActionSchema>;
//# sourceMappingURL=CountryInfoActionSchema.d.ts.map