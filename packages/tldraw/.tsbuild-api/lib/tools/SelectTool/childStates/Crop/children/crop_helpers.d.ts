import { Editor, ShapeWithCrop, Vec } from '@tldraw/editor';
export declare function getTranslateCroppedImageChange(editor: Editor, shape: ShapeWithCrop, delta: Vec): ({
    id: import("@tldraw/editor").TLShapeId;
    meta?: Partial<import("@tldraw/editor").JsonObject> | undefined;
    props?: Partial<{
        crop: import("@tldraw/editor").TLShapeCrop | null;
        h: number;
        w: number;
    }> | undefined;
    type: string;
} & Partial<Omit<ShapeWithCrop, "id" | "meta" | "props" | "type">>) | undefined;
//# sourceMappingURL=crop_helpers.d.ts.map