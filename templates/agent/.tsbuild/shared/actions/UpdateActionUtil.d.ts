import z from 'zod';
import { AgentHelpers } from '../AgentHelpers';
import { Streaming } from '../types/Streaming';
import { AgentActionUtil } from './AgentActionUtil';
declare const UpdateAction: z.ZodObject<{
    _type: z.ZodLiteral<"update">;
    intent: z.ZodString;
    update: z.ZodUnion<readonly [z.ZodObject<{
        _type: z.ZodLiteral<"draw">;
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
        fill: z.ZodOptional<z.ZodEnum<{
            none: "none";
            tint: "tint";
            background: "background";
            solid: "solid";
            pattern: "pattern";
        }>>;
        note: z.ZodString;
        shapeId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        _type: z.ZodEnum<{
            rectangle: "rectangle";
            ellipse: "ellipse";
            triangle: "triangle";
            diamond: "diamond";
            hexagon: "hexagon";
            pill: "pill";
            cloud: "cloud";
            "x-box": "x-box";
            "check-box": "check-box";
            heart: "heart";
            pentagon: "pentagon";
            octagon: "octagon";
            star: "star";
            "parallelogram-right": "parallelogram-right";
            "parallelogram-left": "parallelogram-left";
            trapezoid: "trapezoid";
            "fat-arrow-right": "fat-arrow-right";
            "fat-arrow-left": "fat-arrow-left";
            "fat-arrow-up": "fat-arrow-up";
            "fat-arrow-down": "fat-arrow-down";
        }>;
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
        fill: z.ZodEnum<{
            none: "none";
            tint: "tint";
            background: "background";
            solid: "solid";
            pattern: "pattern";
        }>;
        h: z.ZodNumber;
        note: z.ZodString;
        shapeId: z.ZodString;
        text: z.ZodOptional<z.ZodString>;
        textAlign: z.ZodOptional<z.ZodEnum<{
            start: "start";
            middle: "middle";
            end: "end";
        }>>;
        w: z.ZodNumber;
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>, z.ZodObject<{
        _type: z.ZodLiteral<"line">;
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
        note: z.ZodString;
        shapeId: z.ZodString;
        x1: z.ZodNumber;
        x2: z.ZodNumber;
        y1: z.ZodNumber;
        y2: z.ZodNumber;
    }, z.core.$strip>, z.ZodObject<{
        _type: z.ZodLiteral<"text">;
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
        fontSize: z.ZodOptional<z.ZodNumber>;
        note: z.ZodString;
        shapeId: z.ZodString;
        text: z.ZodString;
        textAlign: z.ZodOptional<z.ZodEnum<{
            start: "start";
            middle: "middle";
            end: "end";
        }>>;
        width: z.ZodOptional<z.ZodNumber>;
        wrap: z.ZodOptional<z.ZodBoolean>;
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>, z.ZodObject<{
        _type: z.ZodLiteral<"arrow">;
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
        fromId: z.ZodNullable<z.ZodString>;
        note: z.ZodString;
        shapeId: z.ZodString;
        text: z.ZodOptional<z.ZodString>;
        toId: z.ZodNullable<z.ZodString>;
        x1: z.ZodNumber;
        x2: z.ZodNumber;
        y1: z.ZodNumber;
        y2: z.ZodNumber;
        bend: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>, z.ZodObject<{
        _type: z.ZodLiteral<"note">;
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
        note: z.ZodString;
        shapeId: z.ZodString;
        text: z.ZodOptional<z.ZodString>;
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>, z.ZodObject<{
        _type: z.ZodLiteral<"unknown">;
        note: z.ZodString;
        shapeId: z.ZodString;
        subType: z.ZodString;
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, z.core.$strip>]>;
}, z.core.$strip>;
type UpdateAction = z.infer<typeof UpdateAction>;
export declare class UpdateActionUtil extends AgentActionUtil<UpdateAction> {
    static type: "update";
    getSchema(): z.ZodObject<{
        _type: z.ZodLiteral<"update">;
        intent: z.ZodString;
        update: z.ZodUnion<readonly [z.ZodObject<{
            _type: z.ZodLiteral<"draw">;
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
            fill: z.ZodOptional<z.ZodEnum<{
                none: "none";
                tint: "tint";
                background: "background";
                solid: "solid";
                pattern: "pattern";
            }>>;
            note: z.ZodString;
            shapeId: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            _type: z.ZodEnum<{
                rectangle: "rectangle";
                ellipse: "ellipse";
                triangle: "triangle";
                diamond: "diamond";
                hexagon: "hexagon";
                pill: "pill";
                cloud: "cloud";
                "x-box": "x-box";
                "check-box": "check-box";
                heart: "heart";
                pentagon: "pentagon";
                octagon: "octagon";
                star: "star";
                "parallelogram-right": "parallelogram-right";
                "parallelogram-left": "parallelogram-left";
                trapezoid: "trapezoid";
                "fat-arrow-right": "fat-arrow-right";
                "fat-arrow-left": "fat-arrow-left";
                "fat-arrow-up": "fat-arrow-up";
                "fat-arrow-down": "fat-arrow-down";
            }>;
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
            fill: z.ZodEnum<{
                none: "none";
                tint: "tint";
                background: "background";
                solid: "solid";
                pattern: "pattern";
            }>;
            h: z.ZodNumber;
            note: z.ZodString;
            shapeId: z.ZodString;
            text: z.ZodOptional<z.ZodString>;
            textAlign: z.ZodOptional<z.ZodEnum<{
                start: "start";
                middle: "middle";
                end: "end";
            }>>;
            w: z.ZodNumber;
            x: z.ZodNumber;
            y: z.ZodNumber;
        }, z.core.$strip>, z.ZodObject<{
            _type: z.ZodLiteral<"line">;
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
            note: z.ZodString;
            shapeId: z.ZodString;
            x1: z.ZodNumber;
            x2: z.ZodNumber;
            y1: z.ZodNumber;
            y2: z.ZodNumber;
        }, z.core.$strip>, z.ZodObject<{
            _type: z.ZodLiteral<"text">;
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
            fontSize: z.ZodOptional<z.ZodNumber>;
            note: z.ZodString;
            shapeId: z.ZodString;
            text: z.ZodString;
            textAlign: z.ZodOptional<z.ZodEnum<{
                start: "start";
                middle: "middle";
                end: "end";
            }>>;
            width: z.ZodOptional<z.ZodNumber>;
            wrap: z.ZodOptional<z.ZodBoolean>;
            x: z.ZodNumber;
            y: z.ZodNumber;
        }, z.core.$strip>, z.ZodObject<{
            _type: z.ZodLiteral<"arrow">;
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
            fromId: z.ZodNullable<z.ZodString>;
            note: z.ZodString;
            shapeId: z.ZodString;
            text: z.ZodOptional<z.ZodString>;
            toId: z.ZodNullable<z.ZodString>;
            x1: z.ZodNumber;
            x2: z.ZodNumber;
            y1: z.ZodNumber;
            y2: z.ZodNumber;
            bend: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>, z.ZodObject<{
            _type: z.ZodLiteral<"note">;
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
            note: z.ZodString;
            shapeId: z.ZodString;
            text: z.ZodOptional<z.ZodString>;
            x: z.ZodNumber;
            y: z.ZodNumber;
        }, z.core.$strip>, z.ZodObject<{
            _type: z.ZodLiteral<"unknown">;
            note: z.ZodString;
            shapeId: z.ZodString;
            subType: z.ZodString;
            x: z.ZodNumber;
            y: z.ZodNumber;
        }, z.core.$strip>]>;
    }, z.core.$strip>;
    getInfo(action: Streaming<UpdateAction>): {
        icon: "cursor";
        description: string;
    };
    sanitizeAction(action: Streaming<UpdateAction>, helpers: AgentHelpers): (Partial<{
        _type: "update";
        intent: string;
        update: {
            _type: "rectangle" | "ellipse" | "triangle" | "diamond" | "hexagon" | "pill" | "cloud" | "x-box" | "check-box" | "heart" | "pentagon" | "octagon" | "star" | "parallelogram-right" | "parallelogram-left" | "trapezoid" | "fat-arrow-right" | "fat-arrow-left" | "fat-arrow-up" | "fat-arrow-down";
            color: "red" | "light-red" | "green" | "light-green" | "blue" | "light-blue" | "orange" | "yellow" | "black" | "violet" | "light-violet" | "grey" | "white";
            fill: "none" | "tint" | "background" | "solid" | "pattern";
            h: number;
            note: string;
            shapeId: string;
            w: number;
            x: number;
            y: number;
            text?: string | undefined;
            textAlign?: "start" | "middle" | "end" | undefined;
        } | {
            _type: "line";
            color: "red" | "light-red" | "green" | "light-green" | "blue" | "light-blue" | "orange" | "yellow" | "black" | "violet" | "light-violet" | "grey" | "white";
            note: string;
            shapeId: string;
            x1: number;
            x2: number;
            y1: number;
            y2: number;
        } | {
            _type: "note";
            color: "red" | "light-red" | "green" | "light-green" | "blue" | "light-blue" | "orange" | "yellow" | "black" | "violet" | "light-violet" | "grey" | "white";
            note: string;
            shapeId: string;
            x: number;
            y: number;
            text?: string | undefined;
        } | {
            _type: "text";
            color: "red" | "light-red" | "green" | "light-green" | "blue" | "light-blue" | "orange" | "yellow" | "black" | "violet" | "light-violet" | "grey" | "white";
            note: string;
            shapeId: string;
            text: string;
            x: number;
            y: number;
            fontSize?: number | undefined;
            textAlign?: "start" | "middle" | "end" | undefined;
            width?: number | undefined;
            wrap?: boolean | undefined;
        } | {
            _type: "arrow";
            color: "red" | "light-red" | "green" | "light-green" | "blue" | "light-blue" | "orange" | "yellow" | "black" | "violet" | "light-violet" | "grey" | "white";
            fromId: string | null;
            note: string;
            shapeId: string;
            toId: string | null;
            x1: number;
            x2: number;
            y1: number;
            y2: number;
            text?: string | undefined;
            bend?: number | undefined;
        } | {
            _type: "draw";
            color: "red" | "light-red" | "green" | "light-green" | "blue" | "light-blue" | "orange" | "yellow" | "black" | "violet" | "light-violet" | "grey" | "white";
            note: string;
            shapeId: string;
            fill?: "none" | "tint" | "background" | "solid" | "pattern" | undefined;
        } | {
            _type: "unknown";
            note: string;
            shapeId: string;
            subType: string;
            x: number;
            y: number;
        };
    }> & {
        complete: false;
        time: number;
    }) | ({
        _type: "update";
        intent: string;
        update: {
            _type: "rectangle" | "ellipse" | "triangle" | "diamond" | "hexagon" | "pill" | "cloud" | "x-box" | "check-box" | "heart" | "pentagon" | "octagon" | "star" | "parallelogram-right" | "parallelogram-left" | "trapezoid" | "fat-arrow-right" | "fat-arrow-left" | "fat-arrow-up" | "fat-arrow-down";
            color: "red" | "light-red" | "green" | "light-green" | "blue" | "light-blue" | "orange" | "yellow" | "black" | "violet" | "light-violet" | "grey" | "white";
            fill: "none" | "tint" | "background" | "solid" | "pattern";
            h: number;
            note: string;
            shapeId: string;
            w: number;
            x: number;
            y: number;
            text?: string | undefined;
            textAlign?: "start" | "middle" | "end" | undefined;
        } | {
            _type: "line";
            color: "red" | "light-red" | "green" | "light-green" | "blue" | "light-blue" | "orange" | "yellow" | "black" | "violet" | "light-violet" | "grey" | "white";
            note: string;
            shapeId: string;
            x1: number;
            x2: number;
            y1: number;
            y2: number;
        } | {
            _type: "note";
            color: "red" | "light-red" | "green" | "light-green" | "blue" | "light-blue" | "orange" | "yellow" | "black" | "violet" | "light-violet" | "grey" | "white";
            note: string;
            shapeId: string;
            x: number;
            y: number;
            text?: string | undefined;
        } | {
            _type: "text";
            color: "red" | "light-red" | "green" | "light-green" | "blue" | "light-blue" | "orange" | "yellow" | "black" | "violet" | "light-violet" | "grey" | "white";
            note: string;
            shapeId: string;
            text: string;
            x: number;
            y: number;
            fontSize?: number | undefined;
            textAlign?: "start" | "middle" | "end" | undefined;
            width?: number | undefined;
            wrap?: boolean | undefined;
        } | {
            _type: "arrow";
            color: "red" | "light-red" | "green" | "light-green" | "blue" | "light-blue" | "orange" | "yellow" | "black" | "violet" | "light-violet" | "grey" | "white";
            fromId: string | null;
            note: string;
            shapeId: string;
            toId: string | null;
            x1: number;
            x2: number;
            y1: number;
            y2: number;
            text?: string | undefined;
            bend?: number | undefined;
        } | {
            _type: "draw";
            color: "red" | "light-red" | "green" | "light-green" | "blue" | "light-blue" | "orange" | "yellow" | "black" | "violet" | "light-violet" | "grey" | "white";
            note: string;
            shapeId: string;
            fill?: "none" | "tint" | "background" | "solid" | "pattern" | undefined;
        } | {
            _type: "unknown";
            note: string;
            shapeId: string;
            subType: string;
            x: number;
            y: number;
        };
    } & {
        complete: true;
        time: number;
    }) | null;
    applyAction(action: Streaming<UpdateAction>, helpers: AgentHelpers): void;
}
export {};
//# sourceMappingURL=UpdateActionUtil.d.ts.map