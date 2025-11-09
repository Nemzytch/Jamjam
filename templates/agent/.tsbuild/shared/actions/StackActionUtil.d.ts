import z from 'zod';
import { AgentHelpers } from '../AgentHelpers';
import { Streaming } from '../types/Streaming';
import { AgentActionUtil } from './AgentActionUtil';
declare const StackAction: z.ZodObject<{
    _type: z.ZodLiteral<"stack">;
    direction: z.ZodEnum<{
        horizontal: "horizontal";
        vertical: "vertical";
    }>;
    gap: z.ZodNumber;
    intent: z.ZodString;
    shapeIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
type IAgentStackEvent = z.infer<typeof StackAction>;
export declare class StackActionUtil extends AgentActionUtil<IAgentStackEvent> {
    static type: "stack";
    getSchema(): z.ZodObject<{
        _type: z.ZodLiteral<"stack">;
        direction: z.ZodEnum<{
            horizontal: "horizontal";
            vertical: "vertical";
        }>;
        gap: z.ZodNumber;
        intent: z.ZodString;
        shapeIds: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
    getInfo(action: Streaming<IAgentStackEvent>): {
        icon: "cursor";
        description: string;
    };
    sanitizeAction(action: Streaming<IAgentStackEvent>, helpers: AgentHelpers): (Partial<{
        _type: "stack";
        direction: "horizontal" | "vertical";
        gap: number;
        intent: string;
        shapeIds: string[];
    }> & {
        complete: false;
        time: number;
    }) | ({
        _type: "stack";
        direction: "horizontal" | "vertical";
        gap: number;
        intent: string;
        shapeIds: string[];
    } & {
        complete: true;
        time: number;
    });
    applyAction(action: Streaming<IAgentStackEvent>): void;
}
export {};
//# sourceMappingURL=StackActionUtil.d.ts.map