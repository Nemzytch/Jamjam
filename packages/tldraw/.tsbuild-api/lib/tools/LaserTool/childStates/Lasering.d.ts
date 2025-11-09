import { StateNode } from '@tldraw/editor';
export declare class Lasering extends StateNode {
    static id: string;
    scribbleId: string;
    onEnter(): void;
    onExit(): void;
    onPointerMove(): void;
    onPointerUp(): void;
    private pushPointToScribble;
    onCancel(): void;
    onComplete(): void;
    private complete;
    private cancel;
}
//# sourceMappingURL=Lasering.d.ts.map