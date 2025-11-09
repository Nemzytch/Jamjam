import z from 'zod';
import { AgentRequest } from '../../types/AgentRequest';
import { ContextItem } from '../../types/ContextItem';
export interface ContextItemsPart {
    type: 'contextItems';
    items: ContextItem[];
    requestType: AgentRequest['type'];
}
export declare const ContextItemsPartSchema: z.ZodObject<{
    type: z.ZodLiteral<"contextItems">;
    items: z.ZodArray<z.ZodAny>;
    requestType: z.ZodEnum<{
        todo: "todo";
        user: "user";
        schedule: "schedule";
        "augment-user-prompt": "augment-user-prompt";
    }>;
}, z.core.$strip>;
//# sourceMappingURL=ContextItemsPartSchema.d.ts.map