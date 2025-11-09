import z from 'zod';
export declare const ImbuePersonalityActionSchema: z.ZodObject<{
    _type: z.ZodLiteral<"imbue-personality">;
    imbuedMessage: z.ZodString;
}, z.core.$strip>;
export type ImbuePersonalityAction = z.infer<typeof ImbuePersonalityActionSchema>;
//# sourceMappingURL=ImbuePersonalityActionSchema.d.ts.map