import z from 'zod';
import { Streaming } from '../types/Streaming';
import { AgentActionUtil } from './AgentActionUtil';
declare const ClearAction: z.ZodObject<{
    _type: z.ZodLiteral<"clear">;
}, z.core.$strip>;
type ClearAction = z.infer<typeof ClearAction>;
export declare class ClearActionUtil extends AgentActionUtil<ClearAction> {
    static type: "clear";
    /**
     * Tell the model what the action's schema is
     */
    getSchema(): z.ZodObject<{
        _type: z.ZodLiteral<"clear">;
    }, z.core.$strip>;
    /**
     * Tell the model how to display this action in the chat history UI
     */
    getInfo(): {
        icon: "trash";
        description: string;
    };
    /**
     * Tell the model how to apply the action
     */
    applyAction(action: Streaming<ClearAction>): void;
}
export {};
//# sourceMappingURL=ClearActionUtil.d.ts.map