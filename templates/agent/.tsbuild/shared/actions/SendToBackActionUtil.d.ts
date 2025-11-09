import z from 'zod';
import { AgentHelpers } from '../AgentHelpers';
import { Streaming } from '../types/Streaming';
import { AgentActionUtil } from './AgentActionUtil';
declare const SendToBackAction: z.ZodObject<{
    _type: z.ZodLiteral<"sendToBack">;
    intent: z.ZodString;
    shapeIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
type SendToBackAction = z.infer<typeof SendToBackAction>;
export declare class SendToBackActionUtil extends AgentActionUtil<SendToBackAction> {
    static type: "sendToBack";
    getSchema(): z.ZodObject<{
        _type: z.ZodLiteral<"sendToBack">;
        intent: z.ZodString;
        shapeIds: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
    getInfo(action: Streaming<SendToBackAction>): {
        icon: "cursor";
        description: string;
    };
    sanitizeAction(action: Streaming<SendToBackAction>, helpers: AgentHelpers): Streaming<{
        _type: "sendToBack";
        intent: string;
        shapeIds: string[];
    }>;
    applyAction(action: Streaming<SendToBackAction>): void;
}
export {};
//# sourceMappingURL=SendToBackActionUtil.d.ts.map