import { StateNode, TLStateNodeConstructor } from '@tldraw/editor';
/** @public */
export declare class EraserTool extends StateNode {
    static id: string;
    static initial: string;
    static isLockable: boolean;
    static children(): TLStateNodeConstructor[];
    onEnter(): void;
}
//# sourceMappingURL=EraserTool.d.ts.map