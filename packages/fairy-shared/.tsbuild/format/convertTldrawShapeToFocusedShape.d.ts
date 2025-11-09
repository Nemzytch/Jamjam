import { Box, Editor, TLShape, TLShapeId } from '@tldraw/editor';
import { FocusedShape } from './FocusedShape';
/**
 * Convert a tldraw shape to a focused shape
 */
export declare function convertTldrawShapeToFocusedShape(editor: Editor, shape: TLShape): FocusedShape;
export declare function convertTldrawShapeToFocusedType(shape: TLShape): FocusedShape['_type'];
export declare function convertTldrawIdToSimpleId(id: TLShapeId): string;
export declare function getDummyBounds(editor: Editor, shape: TLShape): Box;
//# sourceMappingURL=convertTldrawShapeToFocusedShape.d.ts.map