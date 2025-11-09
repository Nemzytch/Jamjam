import { BoxModel, Editor, VecModel } from 'tldraw';
import { TldrawAgent } from '../client/agent/TldrawAgent';
import { SimpleFill } from './format/SimpleFill';
import { SimpleShape } from './format/SimpleShape';
import { ContextItem } from './types/ContextItem';
/**
 * This class contains handles the transformations that happen throughout a
 * request. It contains helpers that can be used to change prompt parts
 * before they get sent to the model, as well as helpers that can be used to
 * change incoming actions as they get streamed back from the model.
 *
 * For example, `applyOffsetToShape` adjusts the position of a shape to make it
 * relative to the current chat origin. The `removeOffsetFromShape` method
 * reverses it. This is helpful because it helps to keep numbers low, which is
 * easier for the model to deal with.
 *
 * Many transformation methods save some state. For example, the
 * `ensureShapeIdIsUnique` method changes a shape's ID if it's not unique, and
 * it saves a record of this change so that further actions can continue to
 * refer to the shape by its untransformed ID.
 */
export declare class AgentHelpers {
    /**
     * The agent that the this intance of AgentHelpers is for.
     */
    agent: TldrawAgent;
    /**
     * The editor that the this intance of AgentHelpers is for.
     */
    editor: Editor;
    constructor(agent: TldrawAgent);
    /**
     * The offset of the current request from the chat origin.
     */
    offset: VecModel;
    /**
     * A map of shape ids that have been transformed as part of this request.
     * The key is the original id, and the value is the transformed id.
     */
    shapeIdMap: Map<string, string>;
    /**
     * A map of rounding diffs, stored by key.
     * These are used to restore the original values of rounded numbers.
     */
    roundingDiffMap: Map<string, number>;
    /**
     * Apply the offset of this request to a position.
     */
    applyOffsetToVec(position: VecModel): VecModel;
    /**
     * Remove the offset of this request from a position.
     */
    removeOffsetFromVec(position: VecModel): VecModel;
    /**
     * Apply the offset of this request to a box.
     */
    applyOffsetToBox(box: BoxModel): BoxModel;
    /**
     * Remove the offset of this request from a box.
     */
    removeOffsetFromBox(box: BoxModel): BoxModel;
    /**
     * Apply the offset of this request to a shape.
     */
    applyOffsetToShape(shape: SimpleShape): SimpleShape;
    /**
     * Apply the offset of this request to a shape partial.
     */
    applyOffsetToShapePartial(shape: Partial<SimpleShape>): Partial<SimpleShape>;
    /**
     * Remove the offset of this request from a shape.
     */
    removeOffsetFromShape(shape: SimpleShape): SimpleShape;
    /**
     * Apply the offset of this request to a context item.
     */
    applyOffsetToContextItem(contextItem: ContextItem): import("./types/ContextItem").ShapeContextItem | import("./types/ContextItem").AreaContextItem | import("./types/ContextItem").PointContextItem | import("./types/ContextItem").ShapesContextItem;
    /**
     * Round the numbers of a context item.
     */
    roundContextItem(contextItem: ContextItem): import("./types/ContextItem").ShapeContextItem | import("./types/ContextItem").AreaContextItem | import("./types/ContextItem").PointContextItem | import("./types/ContextItem").ShapesContextItem;
    /**
     * Ensure that a shape ID is unique.
     * @param id - The id to check.
     * @returns The unique id.
     */
    ensureShapeIdIsUnique(id: string): string;
    /**
     * Ensure that a shape ID refers to a real shape.
     * @param id - The id to check.
     * @returns The real id, or null if the shape doesn't exist.
     */
    ensureShapeIdExists(id: string): string | null;
    /**
     * Ensure that all shape IDs refer to real shapes.
     * @param ids - An array of ids to check.
     * @returns The array of ids, with imaginary ids removed.
     */
    ensureShapeIdsExist(ids: string[]): string[];
    /**
     * Round the coordinates, width, and height of a simple shape.
     * Save the diffs so that they can be restored later.
     * @param shape - The shape to round.
     * @returns The rounded shape.
     */
    roundShape(shape: SimpleShape): SimpleShape;
    /**
     * Round the coordinates, width, and height of a simple shape partial.
     * Save the diffs so that they can be restored later.
     * @param shape - The shape partial to round.
     * @returns The rounded shape partial.
     */
    roundShapePartial(shape: Partial<SimpleShape>): Partial<SimpleShape>;
    /**
     * Reverse the rounding of a shape that we did earlier.
     * This ensures that shape's don't do a tiny jitter when they are updated.
     * @param shape - The shape to unround.
     * @returns The unrounded shape.
     */
    unroundShape(shape: SimpleShape): SimpleShape;
    /**
     * Round a number and save its diff so that it can be restored later.
     * @param number - The number to round.
     * @param key - The key to save the diff under.
     * @returns The rounded number.
     */
    roundAndSaveNumber(number: number, key: string): number;
    /**
     * Reverse the rounding of a number and restore the original value.
     * @param number - The number to unround.
     * @param key - The key to restore the diff from.
     * @returns The unrounded number.
     */
    unroundAndRestoreNumber(number: number, key: string): number;
    /**
     * Round a number property of a shape, and save the diff so that it can be restored later.
     * @param shape - The shape to round.
     * @param property - The property to round.
     * @returns The rounded shape.
     */
    roundProperty<T extends Partial<SimpleShape>>(shape: T, property: keyof T): T;
    /**
     * Reverse the rounding of a number property of a shape, and restore the original value.
     * @param shape - The shape to unround.
     * @param property - The property to unround.
     * @returns The unrounded shape.
     */
    unroundProperty<T extends SimpleShape>(shape: T, property: keyof T): T;
    /**
     * Ensure that a value is a number.
     * Used for checking incoming data from the model.
     * @returns The number, or null if the value is not a number.
     */
    ensureValueIsNumber(value: any): number | null;
    /**
     * Ensure that a value is a vector.
     * Used for checking incoming data from the model.
     * @returns The vector, or null if the value is not a vector.
     */
    ensureValueIsVec(value: any): VecModel | null;
    /**
     * Ensure that a value is a boolean.
     * Used for checking incoming data from the model.
     * @returns The boolean, or null if the value is not a boolean.
     */
    ensureValueIsBoolean(value: any): boolean | null;
    /**
     * Ensure that a value is a simple fill.
     * Used for checking incoming data from the model.
     * @returns The simple fill, or null if the value is not a simple fill.
     */
    ensureValueIsSimpleFill(value: any): SimpleFill | null;
    /**
     * Round the corners of a box.
     */
    roundBox(boxModel: BoxModel): BoxModel;
    /**
     * Round the numbers of a vector.
     */
    roundVec(vecModel: VecModel): VecModel;
}
//# sourceMappingURL=AgentHelpers.d.ts.map