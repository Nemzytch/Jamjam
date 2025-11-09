import z from 'zod';
import { Wand } from '../Wand';
export interface WandPart {
    type: 'wand';
    wand: Wand['type'];
}
export declare const WandPartSchema: z.ZodObject<{
    type: z.ZodLiteral<"wand">;
    wand: z.ZodString;
}, z.core.$strip>;
//# sourceMappingURL=WandPartSchema.d.ts.map