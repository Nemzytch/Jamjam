import { TLShapeId, TLShapePartial } from '@tldraw/tlschema';
import { Editor } from '../editor/Editor';
export declare function getReorderingShapesChanges(editor: Editor, operation: 'toBack' | 'toFront' | 'forward' | 'backward', ids: TLShapeId[], opts?: {
    considerAllShapes?: boolean;
}): TLShapePartial[];
//# sourceMappingURL=reorderShapes.d.ts.map