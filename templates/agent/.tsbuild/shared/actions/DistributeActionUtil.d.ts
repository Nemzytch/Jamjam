import z from 'zod';
import { AgentHelpers } from '../AgentHelpers';
import { Streaming } from '../types/Streaming';
import { AgentActionUtil } from './AgentActionUtil';
declare const DistributeAction: z.ZodObject<{
    _type: z.ZodLiteral<"distribute">;
    direction: z.ZodEnum<{
        horizontal: "horizontal";
        vertical: "vertical";
    }>;
    intent: z.ZodString;
    shapeIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
type DistributeAction = z.infer<typeof DistributeAction>;
export declare class DistributeActionUtil extends AgentActionUtil<DistributeAction> {
    static type: "distribute";
    getSchema(): z.ZodObject<{
        _type: z.ZodLiteral<"distribute">;
        direction: z.ZodEnum<{
            horizontal: "horizontal";
            vertical: "vertical";
        }>;
        intent: z.ZodString;
        shapeIds: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
    getInfo(action: Streaming<DistributeAction>): {
        icon: "cursor";
        description: string;
    };
    sanitizeAction(action: Streaming<DistributeAction>, helpers: AgentHelpers): Streaming<{
        _type: "distribute";
        direction: "horizontal" | "vertical";
        intent: string;
        shapeIds: string[];
    }>;
    applyAction(action: Streaming<DistributeAction>): void;
}
export {};
//# sourceMappingURL=DistributeActionUtil.d.ts.map