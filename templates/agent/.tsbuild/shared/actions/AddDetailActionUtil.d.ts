import z from 'zod';
import { Streaming } from '../types/Streaming';
import { AgentActionUtil } from './AgentActionUtil';
declare const AddDetailAction: z.ZodObject<{
    _type: z.ZodLiteral<"add-detail">;
    intent: z.ZodString;
}, z.core.$strip>;
type AddDetailAction = z.infer<typeof AddDetailAction>;
export declare class AddDetailActionUtil extends AgentActionUtil<AddDetailAction> {
    static type: "add-detail";
    getSchema(): z.ZodObject<{
        _type: z.ZodLiteral<"add-detail">;
        intent: z.ZodString;
    }, z.core.$strip>;
    getInfo(action: Streaming<AddDetailAction>): {
        icon: "pencil";
        description: string;
    };
    applyAction(action: Streaming<AddDetailAction>): void;
}
export {};
//# sourceMappingURL=AddDetailActionUtil.d.ts.map