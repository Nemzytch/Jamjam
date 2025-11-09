import { Editor, TLShape, TLShapeId } from 'tldraw';
import { SimpleShape } from './SimpleShape';
/**
 * Convert a tldraw shape to a simple shape
 */
export declare function convertTldrawShapeToSimpleShape(editor: Editor, shape: TLShape): SimpleShape;
export declare function convertTldrawShapeToSimpleType(shape: TLShape): SimpleShape['_type'];
export declare function convertTldrawIdToSimpleId(id: TLShapeId): string;
//# sourceMappingURL=convertTldrawShapeToSimpleShape.d.ts.map