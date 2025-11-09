import { BoundsSnapPoint, Editor, MatModel, StateNode, TLNoteShape, TLPointerEventInfo, TLShape, TLTickEventInfo, Vec } from '@tldraw/editor';
import { DragAndDropManager } from '../DragAndDropManager';
export type TranslatingInfo = TLPointerEventInfo & {
    creatingMarkId?: string;
    isCreating?: boolean;
    onCreate?(): void;
    onInteractionEnd?: (() => void) | string;
    target: 'shape';
};
export declare class Translating extends StateNode {
    static id: string;
    info: TranslatingInfo;
    selectionSnapshot: TranslatingSnapshot;
    snapshot: TranslatingSnapshot;
    markId: string;
    isCloning: boolean;
    isCreating: boolean;
    onCreate(_shape: null | TLShape): void;
    dragAndDropManager: DragAndDropManager;
    onEnter(info: TranslatingInfo): void;
    onExit(): void;
    onTick({ elapsed }: TLTickEventInfo): void;
    onPointerMove(): void;
    onKeyDown(): void;
    onKeyUp(): void;
    onPointerUp(): void;
    onComplete(): void;
    onCancel(): void;
    protected startCloning(): void;
    protected stopCloning(): void;
    reset(): void;
    protected complete(): void;
    private cancel;
    protected handleStart(): void;
    protected handleEnd(): void;
    protected updateShapes(): void;
    protected updateParentTransforms(): void;
}
declare function getTranslatingSnapshot(editor: Editor): {
    averagePagePoint: Vec;
    initialPageBounds: import("@tldraw/editor").Box;
    initialSnapPoints: BoundsSnapPoint[];
    movingShapes: TLShape[];
    noteAdjacentPositions: undefined | Vec[];
    noteSnapshot: (MovingShapeSnapshot & {
        shape: TLNoteShape;
    }) | undefined;
    shapeSnapshots: MovingShapeSnapshot[];
};
export type TranslatingSnapshot = ReturnType<typeof getTranslatingSnapshot>;
export interface MovingShapeSnapshot {
    shape: TLShape;
    pagePoint: Vec;
    pageRotation: number;
    parentTransform: MatModel | null;
}
export declare function moveShapesToPoint({ editor, snapshot, }: {
    editor: Editor;
    snapshot: TranslatingSnapshot;
}): void;
export {};
//# sourceMappingURL=Translating.d.ts.map