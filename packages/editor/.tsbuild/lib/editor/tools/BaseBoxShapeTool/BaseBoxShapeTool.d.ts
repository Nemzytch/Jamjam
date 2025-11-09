import { TLShape } from '@tldraw/tlschema';
import { StateNode, TLStateNodeConstructor } from '../StateNode';
/** @public */
export declare abstract class BaseBoxShapeTool extends StateNode {
    static id: string;
    static initial: string;
    static children(): TLStateNodeConstructor[];
    abstract shapeType: string;
    onCreate?(_shape: TLShape | null): void | null;
}
//# sourceMappingURL=BaseBoxShapeTool.d.ts.map