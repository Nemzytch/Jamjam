import { StateNode, TLStateNodeConstructor } from '@tldraw/editor';
/** @public */
export declare class LaserTool extends StateNode {
    static id: string;
    static initial: string;
    static children(): TLStateNodeConstructor[];
    static isLockable: boolean;
    onEnter(): void;
}
//# sourceMappingURL=LaserTool.d.ts.map