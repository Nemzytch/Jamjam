import { z } from 'zod';
export declare const SimpleGeoShape: z.ZodObject<{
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
}, z.core.$strip>;
export type SimpleGeoShape = z.infer<typeof SimpleGeoShape>;
declare const SimpleLineShape: z.ZodObject<{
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
}, z.core.$strip>;
export type SimpleLineShape = z.infer<typeof SimpleLineShape>;
declare const SimpleNoteShape: z.ZodObject<{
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
}, z.core.$strip>;
export type SimpleNoteShape = z.infer<typeof SimpleNoteShape>;
declare const SimpleTextShape: z.ZodObject<{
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
}, z.core.$strip>;
export type SimpleTextShape = z.infer<typeof SimpleTextShape>;
declare const SimpleArrowShape: z.ZodObject<{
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
}, z.core.$strip>;
export type SimpleArrowShape = z.infer<typeof SimpleArrowShape>;
declare const SimpleDrawShape: z.ZodObject<{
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
}, z.core.$strip>;
export type SimpleDrawShape = z.infer<typeof SimpleDrawShape>;
declare const SimpleUnknownShape: z.ZodObject<{
    _type: z.ZodLiteral<"unknown">;
    note: z.ZodString;
    shapeId: z.ZodString;
    subType: z.ZodString;
    x: z.ZodNumber;
    y: z.ZodNumber;
}, z.core.$strip>;
export type SimpleUnknownShape = z.infer<typeof SimpleUnknownShape>;
export declare const SimpleShapeSchema: z.ZodUnion<readonly [z.ZodObject<{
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
export type SimpleShape = z.infer<typeof SimpleShapeSchema>;
/**
 * Extract all shape type names from the schema
 */
export declare function getSimpleShapeSchemaNames(): ("rectangle" | "ellipse" | "triangle" | "diamond" | "hexagon" | "pill" | "cloud" | "x-box" | "check-box" | "heart" | "pentagon" | "octagon" | "star" | "parallelogram-right" | "parallelogram-left" | "trapezoid" | "fat-arrow-right" | "fat-arrow-left" | "fat-arrow-up" | "fat-arrow-down" | "note" | "text" | "line" | "arrow" | "draw" | "unknown")[];
export {};
//# sourceMappingURL=SimpleShape.d.ts.map