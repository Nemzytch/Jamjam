import z from 'zod';
import { AgentHelpers } from '../AgentHelpers';
import { Streaming } from '../types/Streaming';
import { AgentActionUtil } from './AgentActionUtil';
declare const MoveAction: z.ZodObject<{
    _type: z.ZodLiteral<"move">;
    intent: z.ZodString;
    shapeId: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
}, z.core.$strip>;
type MoveAction = z.infer<typeof MoveAction>;
export declare class MoveActionUtil extends AgentActionUtil<MoveAction> {
    static type: "move";
    getSchema(): z.ZodObject<{
        _type: z.ZodLiteral<"move">;
        intent: z.ZodString;
        shapeId: z.ZodString;
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>;
    getInfo(action: Streaming<MoveAction>): {
        icon: "cursor";
        description: string;
    };
    sanitizeAction(action: Streaming<MoveAction>, helpers: AgentHelpers): (Partial<{
        _type: "move";
        intent: string;
        shapeId: string;
        x: number;
        y: number;
    }> & {
        complete: false;
        time: number;
    }) | ({
        _type: "move";
        intent: string;
        shapeId: string;
        x: number;
        y: number;
    } & {
        complete: true;
        time: number;
    }) | null;
    applyAction(action: Streaming<MoveAction>, helpers: AgentHelpers): void;
}
export {};
//# sourceMappingURL=MoveActionUtil.d.ts.map