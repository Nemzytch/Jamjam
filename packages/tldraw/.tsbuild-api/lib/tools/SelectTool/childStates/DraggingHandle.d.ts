import { Mat, StateNode, TLArrowShape, TLHandle, TLLineShape, TLPointerEventInfo, TLShapeId, Vec } from '@tldraw/editor';
export type DraggingHandleInfo = TLPointerEventInfo & {
    creatingMarkId?: string;
    isCreating?: boolean;
    onInteractionEnd?: (() => void) | string;
    shape: TLArrowShape | TLLineShape;
    target: 'handle';
};
export declare class DraggingHandle extends StateNode {
    static id: string;
    shapeId: TLShapeId;
    initialHandle: TLHandle;
    initialAdjacentHandle: null | TLHandle;
    initialPagePoint: Vec;
    markId: string;
    initialPageTransform: Mat;
    initialPageRotation: number;
    info: DraggingHandleInfo;
    isPrecise: boolean;
    isPreciseId: null | TLShapeId;
    pointingId: null | TLShapeId;
    onEnter(info: DraggingHandleInfo): void;
    private exactTimeout;
    private resetExactTimeout;
    private clearExactTimeout;
    onPointerMove(): void;
    onKeyDown(): void;
    onKeyUp(): void;
    onPointerUp(): void;
    onComplete(): void;
    onCancel(): void;
    onExit(): void;
    private complete;
    private cancel;
    private update;
}
//# sourceMappingURL=DraggingHandle.d.ts.map