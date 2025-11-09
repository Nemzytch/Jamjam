import z from 'zod';
import { AgentHelpers } from '../AgentHelpers';
import { Streaming } from '../types/Streaming';
import { AgentActionUtil } from './AgentActionUtil';
declare const SetMyViewAction: z.ZodObject<{
    _type: z.ZodLiteral<"setMyView">;
    intent: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    w: z.ZodNumber;
    h: z.ZodNumber;
}, z.core.$strip>;
type SetMyViewAction = z.infer<typeof SetMyViewAction>;
export declare class SetMyViewActionUtil extends AgentActionUtil<SetMyViewAction> {
    static type: "setMyView";
    getSchema(): z.ZodObject<{
        _type: z.ZodLiteral<"setMyView">;
        intent: z.ZodString;
        x: z.ZodNumber;
        y: z.ZodNumber;
        w: z.ZodNumber;
        h: z.ZodNumber;
    }, z.core.$strip>;
    getInfo(action: Streaming<SetMyViewAction>): {
        icon: "eye";
        description: string;
    };
    applyAction(action: Streaming<SetMyViewAction>, helpers: AgentHelpers): void;
}
export {};
//# sourceMappingURL=SetMyViewActionUtil.d.ts.map