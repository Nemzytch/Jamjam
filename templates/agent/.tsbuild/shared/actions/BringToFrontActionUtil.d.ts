import z from 'zod';
import { AgentHelpers } from '../AgentHelpers';
import { Streaming } from '../types/Streaming';
import { AgentActionUtil } from './AgentActionUtil';
declare const BringToFrontAction: z.ZodObject<{
    _type: z.ZodLiteral<"bringToFront">;
    intent: z.ZodString;
    shapeIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
type BringToFrontAction = z.infer<typeof BringToFrontAction>;
export declare class BringToFrontActionUtil extends AgentActionUtil<BringToFrontAction> {
    static type: "bringToFront";
    getSchema(): z.ZodObject<{
        _type: z.ZodLiteral<"bringToFront">;
        intent: z.ZodString;
        shapeIds: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
    getInfo(action: Streaming<BringToFrontAction>): {
        icon: "cursor";
        description: string;
    };
    sanitizeAction(action: Streaming<BringToFrontAction>, helpers: AgentHelpers): Streaming<{
        _type: "bringToFront";
        intent: string;
        shapeIds: string[];
    }>;
    applyAction(action: Streaming<BringToFrontAction>): void;
}
export {};
//# sourceMappingURL=BringToFrontActionUtil.d.ts.map