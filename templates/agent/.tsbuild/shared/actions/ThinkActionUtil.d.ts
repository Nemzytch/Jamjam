import z from 'zod';
import { Streaming } from '../types/Streaming';
import { AgentActionUtil } from './AgentActionUtil';
declare const ThinkAction: z.ZodObject<{
    _type: z.ZodLiteral<"think">;
    text: z.ZodString;
}, z.core.$strip>;
type ThinkAction = z.infer<typeof ThinkAction>;
export declare class ThinkActionUtil extends AgentActionUtil<ThinkAction> {
    static type: "think";
    getSchema(): z.ZodObject<{
        _type: z.ZodLiteral<"think">;
        text: z.ZodString;
    }, z.core.$strip>;
    getInfo(action: Streaming<ThinkAction>): {
        icon: "brain";
        description: string | null;
        summary: string;
    };
}
export {};
//# sourceMappingURL=ThinkActionUtil.d.ts.map