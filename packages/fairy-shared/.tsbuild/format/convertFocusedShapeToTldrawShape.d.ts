import { Editor, TLBindingCreate, TLDefaultShape, TLGeoShapeGeoStyle, TLShape, TLShapeId } from '@tldraw/editor';
import { FocusedGeoType, FocusedShape } from './FocusedShape';
/**
 * Convert a FocusedShape to a shape object to a tldraw shape using defaultShape for fallback values
 * @param editor - The tldraw editor instance
 * @param focusedShape - The focused shape to convert
 * @param defaultShape - The default shape to use for fallback values
 * @returns The converted shape and bindings
 */
export declare function convertFocusedShapeToTldrawShape(editor: Editor, focusedShape: FocusedShape, { defaultShape }: {
    defaultShape: Partial<TLShape>;
}): {
    shape: TLShape | null;
    bindings?: TLBindingCreate[];
};
export declare function convertSimpleIdToTldrawId(id: string): TLShapeId;
export declare function convertSimpleTypeToTldrawType(type: FocusedShape['_type']): TLGeoShapeGeoStyle | TLDefaultShape['type'] | 'unknown';
export declare function convertSimpleGeoTypeToTldrawGeoGeoType(type: FocusedGeoType): TLGeoShapeGeoStyle;
export declare const SIMPLE_TO_GEO_TYPES: Record<FocusedGeoType, TLGeoShapeGeoStyle>;
//# sourceMappingURL=convertFocusedShapeToTldrawShape.d.ts.map