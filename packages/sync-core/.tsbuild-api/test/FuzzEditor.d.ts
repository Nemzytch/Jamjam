import { Editor, TLArrowBinding, TLPageId, TLShapeId, TLStore, VecModel } from 'tldraw';
import { RandomSource } from './RandomSource';
export type Op = {
    dx: number;
    dy: number;
    type: 'move-selection';
} | {
    end: TLArrowBinding | VecModel;
    start: TLArrowBinding | VecModel;
    type: 'create-arrow';
} | {
    height: number;
    parentId?: TLShapeId;
    type: 'create-box';
    width: number;
    x: number;
    y: number;
} | {
    height: number;
    type: 'create-frame';
    width: number;
    x: number;
    y: number;
} | {
    id: TLPageId;
    type: 'create-page';
} | {
    id: TLPageId;
    type: 'delete-page';
} | {
    id: TLPageId;
    type: 'switch-page';
} | {
    id: TLShapeId;
    type: 'delete-shape';
} | {
    id: TLShapeId;
    type: 'deselect-shape';
} | {
    id: TLShapeId;
    type: 'select-shape';
} | {
    pageId: TLPageId;
    type: 'move-selected-shapes-to-page';
} | {
    type: 'delete-selection';
} | {
    type: 'group-selection';
} | {
    type: 'mark-stopping-point';
} | {
    type: 'redo';
} | {
    type: 'undo';
} | {
    type: 'ungroup-selection';
};
export declare class FuzzEditor extends RandomSource {
    readonly id: string;
    readonly store: TLStore;
    editor: Editor;
    constructor(id: string, _seed: number, store: TLStore);
    ops: Op[];
    getRandomShapeId({ selected }?: {
        selected?: boolean;
    }): TLShapeId | undefined;
    getRandomOp(): Op;
    applyOp(op: Op): void;
}
//# sourceMappingURL=FuzzEditor.d.ts.map