import z from 'zod';
import { AgentHelpers } from '../AgentHelpers';
import { Streaming } from '../types/Streaming';
import { AgentActionUtil } from './AgentActionUtil';
declare const PlaceAction: z.ZodObject<{
    _type: z.ZodLiteral<"place">;
    align: z.ZodEnum<{
        start: "start";
        end: "end";
        center: "center";
    }>;
    alignOffset: z.ZodNumber;
    intent: z.ZodString;
    referenceShapeId: z.ZodString;
    side: z.ZodEnum<{
        left: "left";
        right: "right";
        top: "top";
        bottom: "bottom";
    }>;
    sideOffset: z.ZodNumber;
    shapeId: z.ZodString;
}, z.core.$strip>;
type PlaceAction = z.infer<typeof PlaceAction>;
export declare class PlaceActionUtil extends AgentActionUtil<PlaceAction> {
    static type: "place";
    getSchema(): z.ZodObject<{
        _type: z.ZodLiteral<"place">;
        align: z.ZodEnum<{
            start: "start";
            end: "end";
            center: "center";
        }>;
        alignOffset: z.ZodNumber;
        intent: z.ZodString;
        referenceShapeId: z.ZodString;
        side: z.ZodEnum<{
            left: "left";
            right: "right";
            top: "top";
            bottom: "bottom";
        }>;
        sideOffset: z.ZodNumber;
        shapeId: z.ZodString;
    }, z.core.$strip>;
    getInfo(action: Streaming<PlaceAction>): {
        icon: "target";
        description: string;
    };
    sanitizeAction(action: Streaming<PlaceAction>, helpers: AgentHelpers): (Partial<{
        _type: "place";
        align: "start" | "end" | "center";
        alignOffset: number;
        intent: string;
        referenceShapeId: string;
        side: "left" | "right" | "top" | "bottom";
        sideOffset: number;
        shapeId: string;
    }> & {
        complete: false;
        time: number;
    }) | ({
        _type: "place";
        align: "start" | "end" | "center";
        alignOffset: number;
        intent: string;
        referenceShapeId: string;
        side: "left" | "right" | "top" | "bottom";
        sideOffset: number;
        shapeId: string;
    } & {
        complete: true;
        time: number;
    }) | null;
    applyAction(action: Streaming<PlaceAction>): void;
}
export {};
//# sourceMappingURL=PlaceActionUtil.d.ts.map