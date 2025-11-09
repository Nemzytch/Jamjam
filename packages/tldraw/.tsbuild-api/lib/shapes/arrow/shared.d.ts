import { Editor, Geometry2d, Mat, TLArrowBinding, TLArrowBindingProps, TLArrowShape, TLShape, TLShapeId, Vec } from '@tldraw/editor';
import { TLArrowInfo } from './arrow-types';
export declare function getIsArrowStraight(shape: TLArrowShape): boolean;
export interface BoundShapeInfo<T extends TLShape = TLShape> {
    shape: T;
    didIntersect: boolean;
    isExact: boolean;
    isClosed: boolean;
    transform: Mat;
    geometry: Geometry2d;
}
export declare function getBoundShapeInfoForTerminal(editor: Editor, arrow: TLArrowShape, terminalName: 'end' | 'start'): BoundShapeInfo | undefined;
export declare function getArrowTerminalInArrowSpace(editor: Editor, arrowPageTransform: Mat, binding: TLArrowBinding, forceImprecise: boolean): Vec;
/** @public */
export interface TLArrowBindings {
    start: TLArrowBinding | undefined;
    end: TLArrowBinding | undefined;
}
/** @public */
export declare function getArrowBindings(editor: Editor, shape: TLArrowShape): TLArrowBindings;
/** @public */
export declare function getArrowInfo(editor: Editor, shape: TLArrowShape | TLShapeId): TLArrowInfo | undefined;
/** @public */
export declare function getArrowTerminalsInArrowSpace(editor: Editor, shape: TLArrowShape, bindings: TLArrowBindings): {
    end: Vec;
    start: Vec;
};
/**
 * Create or update the arrow binding for a particular arrow terminal. Will clear up if needed.
 * @internal
 */
export declare function createOrUpdateArrowBinding(editor: Editor, arrow: TLArrowShape | TLShapeId, target: TLShape | TLShapeId, props: TLArrowBindingProps): void;
/**
 * Remove any arrow bindings for a particular terminal.
 * @internal
 */
export declare function removeArrowBinding(editor: Editor, arrow: TLArrowShape, terminal: 'end' | 'start'): void;
/** @internal */
export declare const MIN_ARROW_LENGTH = 10;
/** @internal */
export declare const BOUND_ARROW_OFFSET = 10;
/** @internal */
export declare const WAY_TOO_BIG_ARROW_BEND_FACTOR = 10;
/** @public */
export declare const STROKE_SIZES: Record<string, number>;
/**
 * Get the relationships for an arrow that has two bound shape terminals.
 * If the arrow has only one bound shape, then it is always "safe" to apply
 * standard offsets and precision behavior. If the shape is bound to the same
 * shape on both ends, then that is an exception. If one of the shape's
 * terminals is bound to a shape that contains / is contained by the shape that
 * is bound to the other terminal, then that is also an exception.
 *
 * @param editor - the editor instance
 * @param startShapeId - the bound shape from the arrow's start
 * @param endShapeId - the bound shape from the arrow's end
 *
 *  @internal */
export declare function getBoundShapeRelationships(editor: Editor, startShapeId?: TLShapeId, endShapeId?: TLShapeId): "double-bound" | "end-contains-start" | "safe" | "start-contains-end";
//# sourceMappingURL=shared.d.ts.map