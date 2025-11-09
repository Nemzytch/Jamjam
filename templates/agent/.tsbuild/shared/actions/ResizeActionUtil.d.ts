import z from 'zod';
import { AgentHelpers } from '../AgentHelpers';
import { Streaming } from '../types/Streaming';
import { AgentActionUtil } from './AgentActionUtil';
declare const ResizeAction: z.ZodObject<{
    _type: z.ZodLiteral<"resize">;
    intent: z.ZodString;
    originX: z.ZodNumber;
    originY: z.ZodNumber;
    scaleX: z.ZodNumber;
    scaleY: z.ZodNumber;
    shapeIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
type ResizeAction = z.infer<typeof ResizeAction>;
export declare class ResizeActionUtil extends AgentActionUtil<ResizeAction> {
    static type: "resize";
    getSchema(): z.ZodObject<{
        _type: z.ZodLiteral<"resize">;
        intent: z.ZodString;
        originX: z.ZodNumber;
        originY: z.ZodNumber;
        scaleX: z.ZodNumber;
        scaleY: z.ZodNumber;
        shapeIds: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
    getInfo(action: Streaming<ResizeAction>): {
        icon: "cursor";
        description: string;
    };
    sanitizeAction(action: Streaming<ResizeAction>, helpers: AgentHelpers): Streaming<{
        _type: "resize";
        intent: string;
        originX: number;
        originY: number;
        scaleX: number;
        scaleY: number;
        shapeIds: string[];
    }> | null;
    applyAction(action: Streaming<ResizeAction>, helpers: AgentHelpers): void;
}
export {};
//# sourceMappingURL=ResizeActionUtil.d.ts.map