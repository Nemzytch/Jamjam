import z from 'zod';
import { AgentHelpers } from '../AgentHelpers';
import { Streaming } from '../types/Streaming';
import { AgentActionUtil } from './AgentActionUtil';
declare const RotateAction: z.ZodObject<{
    _type: z.ZodLiteral<"rotate">;
    centerY: z.ZodNumber;
    degrees: z.ZodNumber;
    intent: z.ZodString;
    originX: z.ZodNumber;
    originY: z.ZodNumber;
    shapeIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
type RotateAction = z.infer<typeof RotateAction>;
export declare class RotateActionUtil extends AgentActionUtil<RotateAction> {
    static type: "rotate";
    getSchema(): z.ZodObject<{
        _type: z.ZodLiteral<"rotate">;
        centerY: z.ZodNumber;
        degrees: z.ZodNumber;
        intent: z.ZodString;
        originX: z.ZodNumber;
        originY: z.ZodNumber;
        shapeIds: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
    getInfo(action: Streaming<RotateAction>): {
        icon: "cursor";
        description: string;
    };
    sanitizeAction(action: Streaming<RotateAction>, helpers: AgentHelpers): Streaming<{
        _type: "rotate";
        centerY: number;
        degrees: number;
        intent: string;
        originX: number;
        originY: number;
        shapeIds: string[];
    }>;
    applyAction(action: Streaming<RotateAction>, helpers: AgentHelpers): void;
}
export {};
//# sourceMappingURL=RotateActionUtil.d.ts.map