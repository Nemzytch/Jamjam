import { StateNode, TLPointerEventInfo, VecModel } from 'tldraw';
export declare class LassoSelectTool extends StateNode {
    static id: string;
    static children(): (typeof IdleState | typeof LassoingState)[];
    static initial: string;
}
export declare class IdleState extends StateNode {
    static id: string;
    onPointerDown(info: TLPointerEventInfo): void;
}
export declare class LassoingState extends StateNode {
    static id: string;
    info: TLPointerEventInfo;
    markId: null | string;
    points: import("tldraw").Atom<VecModel[], unknown>;
    onEnter(info: TLPointerEventInfo): void;
    private startLasso;
    onPointerMove(): void;
    private addPointToLasso;
    private getShapesInLasso;
    private doesLassoFullyContainShape;
    onPointerUp(): void;
    onComplete(): void;
    complete(): void;
}
//# sourceMappingURL=LassoSelectTool.d.ts.map