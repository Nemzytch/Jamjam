import { StateNode, TLPointerEventInfo, TLRotationSnapshot } from '@tldraw/editor';
export declare class Rotating extends StateNode {
    static id: string;
    snapshot: TLRotationSnapshot;
    info: Extract<TLPointerEventInfo, {
        target: "selection";
    }> & {
        onInteractionEnd?: (() => void) | string;
    };
    markId: string;
    onEnter(info: TLPointerEventInfo & {
        onInteractionEnd?: (() => void) | string;
        target: 'selection';
    }): StateNode | undefined;
    onExit(): void;
    onPointerMove(): void;
    onKeyDown(): void;
    onKeyUp(): void;
    onPointerUp(): void;
    onComplete(): void;
    onCancel(): void;
    private update;
    private cancel;
    private complete;
    _getRotationFromPointerPosition({ snapToNearestDegree }: {
        snapToNearestDegree: boolean;
    }): number;
}
//# sourceMappingURL=Rotating.d.ts.map