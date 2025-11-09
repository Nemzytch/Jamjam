import { StateNode, TLKeyboardEventInfo, TLPointerEventInfo } from '@tldraw/editor';
export declare class TranslatingCrop extends StateNode {
    static id: string;
    info: TLPointerEventInfo & {
        isCreating?: boolean;
        onInteractionEnd?: string;
        target: "shape";
    };
    markId: string;
    private snapshot;
    onEnter(info: TLPointerEventInfo & {
        isCreating?: boolean;
        onInteractionEnd?: string;
        target: 'shape';
    }): void;
    onExit(): void;
    onPointerMove(): void;
    onPointerUp(): void;
    onComplete(): void;
    onCancel(): void;
    onKeyDown(info: TLKeyboardEventInfo): void;
    onKeyUp(info: TLKeyboardEventInfo): void;
    protected complete(): void;
    private cancel;
    private createSnapshot;
    protected updateShapes(): void;
}
//# sourceMappingURL=TranslatingCrop.d.ts.map