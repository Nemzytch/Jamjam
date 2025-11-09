import z from 'zod';
import { AgentHelpers } from '../AgentHelpers';
import { BaseAgentAction } from '../types/BaseAgentAction';
import { Streaming } from '../types/Streaming';
import { AgentActionUtil } from './AgentActionUtil';
declare const DeleteAction: z.ZodObject<{
    _type: z.ZodLiteral<"delete">;
    intent: z.ZodString;
    shapeId: z.ZodString;
}, z.core.$strip>;
type DeleteAction = z.infer<typeof DeleteAction>;
export declare class DeleteActionUtil extends AgentActionUtil<DeleteAction> {
    static type: "delete";
    getSchema(): z.ZodObject<{
        _type: z.ZodLiteral<"delete">;
        intent: z.ZodString;
        shapeId: z.ZodString;
    }, z.core.$strip>;
    getInfo(action: Streaming<DeleteAction>): {
        icon: "trash";
        description: string;
        canGroup: (other: Streaming<BaseAgentAction>) => boolean;
    };
    sanitizeAction(action: Streaming<DeleteAction>, helpers: AgentHelpers): (Partial<{
        _type: "delete";
        intent: string;
        shapeId: string;
    }> & {
        complete: false;
        time: number;
    }) | ({
        _type: "delete";
        intent: string;
        shapeId: string;
    } & {
        complete: true;
        time: number;
    }) | null;
    applyAction(action: Streaming<DeleteAction>): void;
}
export {};
//# sourceMappingURL=DeleteActionUtil.d.ts.map