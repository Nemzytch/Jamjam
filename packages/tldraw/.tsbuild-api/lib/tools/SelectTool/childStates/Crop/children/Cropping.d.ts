import { SelectionHandle, StateNode, TLPointerEventInfo } from '@tldraw/editor';
export declare class Cropping extends StateNode {
    static id: string;
    info: TLPointerEventInfo & {
        handle: SelectionHandle;
        onInteractionEnd?: (() => void) | string;
        target: "selection";
    };
    markId: string;
    private snapshot;
    onEnter(info: TLPointerEventInfo & {
        handle: SelectionHandle;
        onInteractionEnd?: (() => void) | string;
        target: 'selection';
    }): void;
    onPointerMove(): void;
    onKeyDown(): void;
    onKeyUp(): void;
    onPointerUp(): void;
    onComplete(): void;
    onCancel(): void;
    onExit(): void;
    private updateCursor;
    private updateShapes;
    private complete;
    private cancel;
    private createSnapshot;
}
//# sourceMappingURL=Cropping.d.ts.map