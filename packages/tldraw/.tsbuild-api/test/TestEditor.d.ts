import { BoxModel, Editor, IdOf, RequiredKeys, RotateCorner, SelectionHandle, TLArrowShape, TLContent, TLEditorOptions, TLEventInfo, TLKeyboardEventInfo, TLPinchEventInfo, TLPointerEventInfo, TLShape, TLShapeId, TLShapePartial, TLStoreOptions, TLWheelEventInfo, Vec, VecLike } from '@tldraw/editor';
declare module 'vitest' {
    interface Matchers<T = any> {
        toCloselyMatchObject(expected: any, roundToNearest?: number): void;
    }
}
export declare class TestEditor extends Editor {
    constructor(options?: Partial<Omit<TLEditorOptions, 'store'>>, storeOptions?: Partial<TLStoreOptions>);
    getHistory(): import("@tldraw/editor").HistoryManager<import("@tldraw/editor").TLRecord>;
    private _lastCreatedShapes;
    /**
     * Get the last created shapes.
     *
     * @param count - The number of shapes to get.
     */
    getLastCreatedShapes(count?: number): TLShape[];
    /**
     * Get the last created shape.
     */
    getLastCreatedShape<T extends TLShape>(): T;
    elm: HTMLElement;
    readonly bounds: {
        bottom: number;
        height: number;
        left: number;
        right: number;
        top: number;
        width: number;
        x: number;
        y: number;
    };
    /**
     * The center of the viewport in the current page space.
     *
     * @public
     */
    getViewportPageCenter(): Vec;
    setScreenBounds(bounds: BoxModel, center?: boolean): this;
    clipboard: null | TLContent;
    copy(ids?: TLShapeId[]): this;
    cut(ids?: TLShapeId[]): this;
    paste(point?: VecLike): this;
    /**
     * If you need to trigger a double click, you can either mock the implementation of one of these
     * methods, or call mockRestore() to restore the actual implementation (e.g.
     * _transformPointerDownSpy.mockRestore())
     */
    _transformPointerDownSpy: import("vitest").MockInstance<(info: TLPointerEventInfo) => import("@tldraw/editor").TLClickEventInfo | TLPointerEventInfo>;
    _transformPointerUpSpy: import("vitest").MockInstance<(info: TLPointerEventInfo) => import("@tldraw/editor").TLClickEventInfo | TLPointerEventInfo>;
    testShapeID(id: string): TLShapeId;
    testPageID(id: string): import("@tldraw/editor").TLPageId;
    expectToBeIn(path: string): this;
    expectCameraToBe(x: number, y: number, z: number): this;
    expectShapeToMatch<T extends TLShape = TLShape>(...model: RequiredKeys<Partial<TLShapePartial<T>>, 'id'>[]): this;
    expectPageBoundsToBe<T extends TLShape = TLShape>(id: IdOf<T>, bounds: Partial<BoxModel>): this;
    expectScreenBoundsToBe<T extends TLShape = TLShape>(id: IdOf<T>, bounds: Partial<BoxModel>): this;
    protected getInfo<T extends TLEventInfo>(info: string | T): T;
    protected getPointerEventInfo(x?: number, y?: number, options?: Partial<TLPointerEventInfo> | TLShapeId, modifiers?: EventModifiers): TLPointerEventInfo;
    protected getKeyboardEventInfo(key: string, name: TLKeyboardEventInfo['name'], options?: Partial<Exclude<TLKeyboardEventInfo, "point">>): TLKeyboardEventInfo;
    /**
    Some of our updates are not synchronous any longer. For example, drawing happens on tick instead of on pointer move.
    You can use this helper to force the tick, which will then process all the updates.
    */
    forceTick(count?: number): this;
    pointerMove(x?: number, y?: number, options?: PointerEventInit, modifiers?: EventModifiers): this;
    pointerDown(x?: number, y?: number, options?: PointerEventInit, modifiers?: EventModifiers): this;
    pointerUp(x?: number, y?: number, options?: PointerEventInit, modifiers?: EventModifiers): this;
    click(x?: number, y?: number, options?: PointerEventInit, modifiers?: EventModifiers): this;
    rightClick(x?: number, y?: number, options?: PointerEventInit, modifiers?: EventModifiers): this;
    doubleClick(x?: number, y?: number, options?: PointerEventInit, modifiers?: EventModifiers): this;
    keyPress(key: string, options?: Partial<Exclude<TLKeyboardEventInfo, "key">>): this;
    keyDown(key: string, options?: Partial<Exclude<TLKeyboardEventInfo, "key">>): this;
    keyRepeat(key: string, options?: Partial<Exclude<TLKeyboardEventInfo, "key">>): this;
    keyUp(key: string, options?: Partial<Omit<TLKeyboardEventInfo, "key">>): this;
    wheel(dx: number, dy: number, options?: Partial<Omit<TLWheelEventInfo, "delta">>): this;
    pan(offset: VecLike): this;
    pinchStart(x: number | undefined, y: number | undefined, z: number, dx: number, dy: number, dz: number, options?: Partial<Omit<TLPinchEventInfo, "delta" | "offset" | "point">>): this;
    pinchTo(x: number | undefined, y: number | undefined, z: number, dx: number, dy: number, dz: number, options?: Partial<Omit<TLPinchEventInfo, "delta" | "offset" | "point">>): this;
    pinchEnd(x: number | undefined, y: number | undefined, z: number, dx: number, dy: number, dz: number, options?: Partial<Omit<TLPinchEventInfo, "delta" | "offset" | "point">>): this;
    rotateSelection(angleRadians: number, { handle, shiftKey, }?: {
        handle?: RotateCorner;
        shiftKey?: boolean;
    }): this;
    /**
     * The center of the selection bounding box.
     *
     * @readonly
     * @public
     */
    getSelectionPageCenter(): null | Vec;
    translateSelection(dx: number, dy: number, options?: Partial<TLPointerEventInfo>): this;
    resizeSelection({ scaleX, scaleY }: {
        scaleX?: number | undefined;
        scaleY?: number | undefined;
    }, handle: SelectionHandle, options?: Partial<TLPointerEventInfo>): this;
    createShapesFromJsx(shapesJsx: React.JSX.Element | React.JSX.Element[]): Record<string, TLShapeId> & {
        bindings: Record<string, import("@tldraw/editor").TLBindingId>;
    };
    /**
     * Get the page point (or absolute point) of a shape.
     *
     * @example
     * ```ts
     * editor.getPagePoint(myShape)
     * ```
     *
     * @param shape - The shape to get the page point for.
     *
     * @public
     */
    getPageCenter(shape: TLShape): null | Vec;
    /**
     * Get the page rotation (or absolute rotation) of a shape by its id.
     *
     * @example
     * ```ts
     * editor.getPageRotationById(myShapeId)
     * ```
     *
     * @param id - The id of the shape to get the page rotation for.
     */
    getPageRotationById(id: TLShapeId): number;
    getPageRotation(shape: TLShape): number;
    getArrowsBoundTo(shapeId: TLShapeId): TLArrowShape[];
}
export declare const defaultShapesIds: {
    box1: TLShapeId;
    box2: TLShapeId;
    ellipse1: TLShapeId;
};
export declare const createDefaultShapes: () => TLShapePartial[];
type PointerEventInit = Partial<TLPointerEventInfo> | TLShapeId;
type EventModifiers = Partial<Pick<TLPointerEventInfo, 'altKey' | 'ctrlKey' | 'shiftKey'>>;
export {};
//# sourceMappingURL=TestEditor.d.ts.map