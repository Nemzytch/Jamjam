import z from 'zod';
import { Streaming } from '../types/Streaming';
import { AgentActionUtil } from './AgentActionUtil';
declare const MessageAction: z.ZodObject<{
    _type: z.ZodLiteral<"message">;
    text: z.ZodString;
}, z.core.$strip>;
type MessageAction = z.infer<typeof MessageAction>;
export declare class MessageActionUtil extends AgentActionUtil<MessageAction> {
    static type: "message";
    getSchema(): z.ZodObject<{
        _type: z.ZodLiteral<"message">;
        text: z.ZodString;
    }, z.core.$strip>;
    getInfo(action: Streaming<MessageAction>): {
        description: string;
        canGroup: () => boolean;
    };
}
export {};
//# sourceMappingURL=MessageActionUtil.d.ts.map