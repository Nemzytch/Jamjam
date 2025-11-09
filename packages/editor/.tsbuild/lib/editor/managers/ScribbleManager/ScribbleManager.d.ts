import { TLScribble, VecModel } from '@tldraw/tlschema';
import { Editor } from '../../Editor';
/** @public */
export interface ScribbleItem {
    id: string;
    scribble: TLScribble;
    timeoutMs: number;
    delayRemaining: number;
    prev: null | VecModel;
    next: null | VecModel;
}
/** @public */
export declare class ScribbleManager {
    private editor;
    scribbleItems: Map<string, ScribbleItem>;
    state: "paused" | "running";
    constructor(editor: Editor);
    addScribble(scribble: Partial<TLScribble>, id?: string): ScribbleItem;
    reset(): void;
    /**
     * Start stopping the scribble. The scribble won't be removed until its last point is cleared.
     *
     * @public
     */
    stop(id: ScribbleItem['id']): ScribbleItem;
    /**
     * Set the scribble's next point.
     *
     * @param id - The id of the scribble to add a point to.
     * @param x - The x coordinate of the point.
     * @param y - The y coordinate of the point.
     * @param z - The z coordinate of the point.
     * @public
     */
    addPoint(id: ScribbleItem['id'], x: number, y: number, z?: number): ScribbleItem;
    /**
     * Update on each animation frame.
     *
     * @param elapsed - The number of milliseconds since the last tick.
     * @public
     */
    tick(elapsed: number): void;
}
//# sourceMappingURL=ScribbleManager.d.ts.map