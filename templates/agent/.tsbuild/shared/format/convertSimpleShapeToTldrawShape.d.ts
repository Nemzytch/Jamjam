import { Editor, TLBindingCreate, TLDefaultShape, TLGeoShapeGeoStyle, TLShape, TLShapeId } from 'tldraw';
import { SimpleGeoShapeType } from './SimpleGeoShapeType';
import { SimpleShape } from './SimpleShape';
/**
 * Convert a SimpleShape to a shape object to a tldraw shape using defaultShape for fallback values
 * @param editor - The tldraw editor instance
 * @param simpleShape - The simple shape to convert
 * @param defaultShape - The default shape to use for fallback values
 * @returns The converted shape and bindings
 */
export declare function convertSimpleShapeToTldrawShape(editor: Editor, simpleShape: SimpleShape, { defaultShape }: {
    defaultShape: Partial<TLShape>;
}): {
    shape: TLShape;
    bindings?: TLBindingCreate[];
};
export declare function convertSimpleIdToTldrawId(id: string): TLShapeId;
export declare function convertSimpleTypeToTldrawType(type: SimpleShape['_type']): TLGeoShapeGeoStyle | TLDefaultShape['type'] | 'unknown';
export declare function convertSimpleGeoTypeToTldrawGeoGeoType(type: SimpleGeoShapeType): TLGeoShapeGeoStyle;
export declare const SIMPLE_TO_GEO_TYPES: Record<SimpleGeoShapeType, TLGeoShapeGeoStyle>;
//# sourceMappingURL=convertSimpleShapeToTldrawShape.d.ts.map