import z from 'zod';
export type PersonalityPart = z.infer<typeof PersonalityPartSchema>;
export declare const PersonalityPartSchema: z.ZodObject<{
    type: z.ZodLiteral<"personality">;
    personality: z.ZodString;
}, z.core.$strip>;
//# sourceMappingURL=PersonalityPartSchema.d.ts.map