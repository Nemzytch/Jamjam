import z from 'zod';
import { AgentHelpers } from '../AgentHelpers';
import { Streaming } from '../types/Streaming';
import { AgentActionUtil } from './AgentActionUtil';
declare const AlignAction: z.ZodObject<{
    _type: z.ZodLiteral<"align">;
    alignment: z.ZodEnum<{
        left: "left";
        right: "right";
        top: "top";
        bottom: "bottom";
        "center-horizontal": "center-horizontal";
        "center-vertical": "center-vertical";
    }>;
    gap: z.ZodNumber;
    intent: z.ZodString;
    shapeIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
type AlignAction = z.infer<typeof AlignAction>;
export declare class AlignActionUtil extends AgentActionUtil<AlignAction> {
    static type: "align";
    getSchema(): z.ZodObject<{
        _type: z.ZodLiteral<"align">;
        alignment: z.ZodEnum<{
            left: "left";
            right: "right";
            top: "top";
            bottom: "bottom";
            "center-horizontal": "center-horizontal";
            "center-vertical": "center-vertical";
        }>;
        gap: z.ZodNumber;
        intent: z.ZodString;
        shapeIds: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
    getInfo(action: Streaming<AlignAction>): {
        icon: "cursor";
        description: string;
    };
    sanitizeAction(action: Streaming<AlignAction>, helpers: AgentHelpers): Streaming<{
        _type: "align";
        alignment: "left" | "right" | "top" | "bottom" | "center-horizontal" | "center-vertical";
        gap: number;
        intent: string;
        shapeIds: string[];
    }>;
    applyAction(action: Streaming<AlignAction>): void;
}
export {};
//# sourceMappingURL=AlignActionUtil.d.ts.map