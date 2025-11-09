import { Editor, ShapeWithCrop, Vec } from '@tldraw/editor';
export declare function getTranslateCroppedImageChange(editor: Editor, shape: ShapeWithCrop, delta: Vec): ({
    id: import("@tldraw/editor").TLShapeId;
    type: string;
    props?: Partial<{
        w: number;
        h: number;
        crop: import("@tldraw/editor").TLShapeCrop | null;
    }> | undefined;
    meta?: Partial<import("@tldraw/editor").JsonObject> | undefined;
} & Partial<Omit<ShapeWithCrop, "type" | "props" | "id" | "meta">>) | undefined;
//# sourceMappingURL=crop_helpers.d.ts.map