import { Editor, IndexKey, TLNoteShape, Vec } from '@tldraw/editor';
/** @internal */
export declare const CLONE_HANDLE_MARGIN = 0;
/** @internal */
export declare const NOTE_SIZE = 200;
/** @internal */
export declare const NOTE_CENTER_OFFSET: Vec;
/** @internal */
export declare const NOTE_ADJACENT_POSITION_SNAP_RADIUS = 10;
/**
 * Get the adjacent positions for a particular note shape.
 *
 * @param pagePoint - The point of the note shape on the page.
 * @param pageRotation - The rotation of the note shape on the page.
 * @param growY - The growY of the note shape.
 * @param extraHeight - The extra height to add to the top position above the note shape (ie the growY of the dragging shape).
 *
 * @internal */
export declare function getNoteAdjacentPositions(editor: Editor, pagePoint: Vec, pageRotation: number, growY: number, extraHeight: number, scale: number): Record<IndexKey, Vec>;
/**
 * Get all of the available note adjacent positions, excluding the selected shapes.
 *
 * @param editor - The editor instance.
 * @param rotation - The rotation of the note shape.
 * @param extraHeight - The extra height to add to the top position above the note shape (ie the growY of the dragging shape).
 *
 * @internal */
export declare function getAvailableNoteAdjacentPositions(editor: Editor, rotation: number, scale: number, extraHeight: number): Vec[];
/**
 * For a particular adjacent note position, get the shape in that position or create a new one.
 *
 * @param editor - The editor instance.
 * @param shape - The note shape to create or select.
 * @param center - The center of the note shape.
 * @param pageRotation - The rotation of the note shape on the page.
 * @param forceNew - Whether to force the creation of a new note shape.
 *
 * @internal */
export declare function getNoteShapeForAdjacentPosition(editor: Editor, shape: TLNoteShape, center: Vec, pageRotation: number, forceNew?: boolean): import("@tldraw/editor").TLUnknownShape | undefined;
//# sourceMappingURL=noteHelpers.d.ts.map