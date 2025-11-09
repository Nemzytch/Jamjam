import z from 'zod';
import { AgentHelpers } from '../AgentHelpers';
import { Streaming } from '../types/Streaming';
import { AgentActionUtil } from './AgentActionUtil';
declare const CountShapesAction: z.ZodObject<{
    _type: z.ZodLiteral<"count">;
    expression: z.ZodString;
}, z.core.$strip>;
type CountShapesAction = z.infer<typeof CountShapesAction>;
export declare class CountShapesActionUtil extends AgentActionUtil<CountShapesAction> {
    static type: "count";
    getSchema(): z.ZodObject<{
        _type: z.ZodLiteral<"count">;
        expression: z.ZodString;
    }, z.core.$strip>;
    getInfo(action: Streaming<CountShapesAction>): {
        icon: "search";
        description: string;
    };
    applyAction(action: Streaming<CountShapesAction>, helpers: AgentHelpers): Promise<void>;
}
export {};
//# sourceMappingURL=CountShapesActionUtil.d.ts.map