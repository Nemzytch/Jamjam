import z from 'zod';
import { AgentHelpers } from '../AgentHelpers';
import { Streaming } from '../types/Streaming';
import { AgentActionUtil } from './AgentActionUtil';
declare const ReviewAction: z.ZodObject<{
    _type: z.ZodLiteral<"review">;
    intent: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
    w: z.ZodNumber;
    h: z.ZodNumber;
}, z.core.$strip>;
type ReviewAction = z.infer<typeof ReviewAction>;
export declare class ReviewActionUtil extends AgentActionUtil<ReviewAction> {
    static type: "review";
    getSchema(): z.ZodObject<{
        _type: z.ZodLiteral<"review">;
        intent: z.ZodString;
        x: z.ZodNumber;
        y: z.ZodNumber;
        w: z.ZodNumber;
        h: z.ZodNumber;
    }, z.core.$strip>;
    getInfo(action: Streaming<ReviewAction>): {
        icon: "search";
        description: string;
    };
    applyAction(action: Streaming<ReviewAction>, helpers: AgentHelpers): void;
}
export {};
//# sourceMappingURL=ReviewActionUtil.d.ts.map