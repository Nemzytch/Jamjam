import z from 'zod';
import { AgentHelpers } from '../AgentHelpers';
import { Streaming } from '../types/Streaming';
import { AgentActionUtil } from './AgentActionUtil';
declare const PenAction: z.ZodObject<{
    _type: z.ZodLiteral<"pen">;
    color: z.ZodEnum<{
        red: "red";
        "light-red": "light-red";
        green: "green";
        "light-green": "light-green";
        blue: "blue";
        "light-blue": "light-blue";
        orange: "orange";
        yellow: "yellow";
        black: "black";
        violet: "violet";
        "light-violet": "light-violet";
        grey: "grey";
        white: "white";
    }>;
    closed: z.ZodBoolean;
    fill: z.ZodEnum<{
        none: "none";
        tint: "tint";
        background: "background";
        solid: "solid";
        pattern: "pattern";
    }>;
    intent: z.ZodString;
    points: z.ZodArray<z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>>;
    style: z.ZodEnum<{
        smooth: "smooth";
        straight: "straight";
    }>;
}, z.core.$strip>;
type PenAction = z.infer<typeof PenAction>;
export declare class PenActionUtil extends AgentActionUtil<PenAction> {
    static type: "pen";
    getSchema(): z.ZodObject<{
        _type: z.ZodLiteral<"pen">;
        color: z.ZodEnum<{
            red: "red";
            "light-red": "light-red";
            green: "green";
            "light-green": "light-green";
            blue: "blue";
            "light-blue": "light-blue";
            orange: "orange";
            yellow: "yellow";
            black: "black";
            violet: "violet";
            "light-violet": "light-violet";
            grey: "grey";
            white: "white";
        }>;
        closed: z.ZodBoolean;
        fill: z.ZodEnum<{
            none: "none";
            tint: "tint";
            background: "background";
            solid: "solid";
            pattern: "pattern";
        }>;
        intent: z.ZodString;
        points: z.ZodArray<z.ZodObject<{
            x: z.ZodNumber;
            y: z.ZodNumber;
        }, z.core.$strip>>;
        style: z.ZodEnum<{
            smooth: "smooth";
            straight: "straight";
        }>;
    }, z.core.$strip>;
    getInfo(action: Streaming<PenAction>): {
        icon: "pencil";
        description: string;
    };
    sanitizeAction(action: Streaming<PenAction>, helpers: AgentHelpers): Streaming<{
        _type: "pen";
        color: "red" | "light-red" | "green" | "light-green" | "blue" | "light-blue" | "orange" | "yellow" | "black" | "violet" | "light-violet" | "grey" | "white";
        closed: boolean;
        fill: "none" | "tint" | "background" | "solid" | "pattern";
        intent: string;
        points: {
            x: number;
            y: number;
        }[];
        style: "smooth" | "straight";
    }>;
    applyAction(action: Streaming<PenAction>, helpers: AgentHelpers): void;
}
export {};
//# sourceMappingURL=PenActionUtil.d.ts.map