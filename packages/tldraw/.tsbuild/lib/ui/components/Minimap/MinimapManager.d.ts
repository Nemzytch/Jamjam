import { Box, ComputedCache, Editor, TLShape, Vec } from '@tldraw/editor';
import { setupWebGl } from './minimap-webgl-setup';
export declare class MinimapManager {
    editor: Editor;
    readonly elem: HTMLCanvasElement;
    readonly container: HTMLElement;
    disposables: (() => void)[];
    close(): void;
    gl: ReturnType<typeof setupWebGl>;
    shapeGeometryCache: ComputedCache<Float32Array | null, TLShape>;
    constructor(editor: Editor, elem: HTMLCanvasElement, container: HTMLElement);
    private _getColors;
    private colors;
    updateColors(): void;
    readonly id: string;
    getDpr(): number;
    getContentPageBounds(): Box;
    getContentScreenBounds(): Box;
    private _getCanvasBoundingRect;
    private readonly canvasBoundingClientRect;
    getCanvasScreenBounds(): Box;
    private _listenForCanvasResize;
    getCanvasSize(): Vec;
    getCanvasClientPosition(): Vec;
    originPagePoint: Vec;
    originPageCenter: Vec;
    isInViewport: boolean;
    /** Get the canvas's true bounds converted to page bounds. */
    getCanvasPageBounds(): Box;
    getZoom(): number;
    getCanvasPageBoundsArray(): Float32Array<ArrayBuffer>;
    getMinimapPagePoint(clientX: number, clientY: number): Vec;
    minimapScreenPointToPagePoint(x: number, y: number, shiftKey?: boolean, clampToBounds?: boolean): Vec;
    render(): void;
    private drawShapes;
    private drawViewport;
    drawCollaborators(): void;
}
//# sourceMappingURL=MinimapManager.d.ts.map