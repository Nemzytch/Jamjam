import z from 'zod';
import { AgentHelpers } from '../AgentHelpers';
import { Streaming } from '../types/Streaming';
import { AgentActionUtil } from './AgentActionUtil';
declare const LabelAction: z.ZodObject<{
    _type: z.ZodLiteral<"label">;
    intent: z.ZodString;
    shapeId: z.ZodString;
    text: z.ZodString;
}, z.core.$strip>;
type ILabelEvent = z.infer<typeof LabelAction>;
export declare class LabelActionUtil extends AgentActionUtil<ILabelEvent> {
    static type: "label";
    getSchema(): z.ZodObject<{
        _type: z.ZodLiteral<"label">;
        intent: z.ZodString;
        shapeId: z.ZodString;
        text: z.ZodString;
    }, z.core.$strip>;
    getInfo(action: Streaming<ILabelEvent>): {
        icon: "pencil";
        description: string;
    };
    sanitizeAction(action: Streaming<ILabelEvent>, helpers: AgentHelpers): (Partial<{
        _type: "label";
        intent: string;
        shapeId: string;
        text: string;
    }> & {
        complete: false;
        time: number;
    }) | ({
        _type: "label";
        intent: string;
        shapeId: string;
        text: string;
    } & {
        complete: true;
        time: number;
    }) | null;
    applyAction(action: Streaming<ILabelEvent>): void;
}
export {};
//# sourceMappingURL=LabelActionUtil.d.ts.map