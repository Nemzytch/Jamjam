import { z } from 'zod';
export declare const SimpleGeoShapeTypeSchema: z.ZodEnum<{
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
export type SimpleGeoShapeType = z.infer<typeof SimpleGeoShapeTypeSchema>;
//# sourceMappingURL=SimpleGeoShapeType.d.ts.map