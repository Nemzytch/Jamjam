import { StateNode, Vec } from '@tldraw/editor';
export declare class Dragging extends StateNode {
    static id: string;
    initialCamera: Vec;
    onEnter(): void;
    onPointerMove(): void;
    onPointerUp(): void;
    onCancel(): void;
    onComplete(): void;
    private update;
    private complete;
}
//# sourceMappingURL=Dragging.d.ts.map