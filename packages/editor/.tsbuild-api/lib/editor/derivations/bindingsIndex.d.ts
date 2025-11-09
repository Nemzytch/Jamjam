import { Computed } from '@tldraw/state';
import { TLBinding, TLShapeId } from '@tldraw/tlschema';
import { Editor } from '../Editor';
type TLBindingsIndex = Map<TLShapeId, TLBinding[]>;
export declare const bindingsIndex: (editor: Editor) => Computed<TLBindingsIndex>;
export {};
//# sourceMappingURL=bindingsIndex.d.ts.map