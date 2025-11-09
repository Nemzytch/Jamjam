import { BaseRecord, RecordId } from '@tldraw/store';
import { JsonObject } from '@tldraw/utils';
import { T } from '@tldraw/validate';
import { BoxModel } from '../misc/geometry-types';
import { TLCursor } from '../misc/TLCursor';
import { TLOpacityType } from '../misc/TLOpacity';
import { TLScribble } from '../misc/TLScribble';
import { StyleProp } from '../styles/StyleProp';
import { TLPageId } from './TLPage';
import { TLShapeId } from './TLShape';
/**
 * State that is particular to a single browser tab. The TLInstance record stores
 * all session-specific state including cursor position, selected tools, UI preferences,
 * and temporary interaction state.
 *
 * Each browser tab has exactly one TLInstance record that persists for the duration
 * of the session and tracks the user's current interaction state.
 *
 * @example
 * ```ts
 * const instance: TLInstance = {
 *   id: 'instance:instance',
 *   typeName: 'instance',
 *   currentPageId: 'page:page1',
 *   cursor: { type: 'default', rotation: 0 },
 *   screenBounds: { x: 0, y: 0, w: 1920, h: 1080 },
 *   isFocusMode: false,
 *   isGridMode: true
 * }
 * ```
 *
 * @public
 */
export interface TLInstance extends BaseRecord<'instance', TLInstanceId> {
    currentPageId: TLPageId;
    opacityForNextShape: TLOpacityType;
    stylesForNextShape: Record<string, unknown>;
    followingUserId: null | string;
    highlightedUserIds: string[];
    brush: BoxModel | null;
    cursor: TLCursor;
    scribbles: TLScribble[];
    isFocusMode: boolean;
    isDebugMode: boolean;
    isToolLocked: boolean;
    exportBackground: boolean;
    screenBounds: BoxModel;
    insets: boolean[];
    zoomBrush: BoxModel | null;
    chatMessage: string;
    isChatting: boolean;
    isPenMode: boolean;
    isGridMode: boolean;
    isFocused: boolean;
    devicePixelRatio: number;
    /**
     * This is whether the primary input mechanism includes a pointing device of limited accuracy,
     * such as a finger on a touchscreen.
     */
    isCoarsePointer: boolean;
    /**
     * Will be null if the pointer doesn't support hovering (e.g. touch), but true or false
     * otherwise
     */
    isHoveringCanvas: boolean | null;
    openMenus: string[];
    isChangingStyle: boolean;
    isReadonly: boolean;
    meta: JsonObject;
    duplicateProps: {
        offset: {
            x: number;
            y: number;
        };
        shapeIds: TLShapeId[];
    } | null;
}
/**
 * Configuration object defining which TLInstance properties should be preserved
 * when loading snapshots across browser sessions. Properties marked as `true`
 * represent user preferences that should persist, while `false` indicates
 * temporary state that should reset.
 *
 * @internal
 */
export declare const shouldKeyBePreservedBetweenSessions: {
    readonly brush: false;
    readonly chatMessage: false;
    readonly currentPageId: false;
    readonly cursor: false;
    readonly devicePixelRatio: true;
    readonly duplicateProps: false;
    readonly exportBackground: true;
    readonly followingUserId: false;
    readonly highlightedUserIds: false;
    readonly id: false;
    readonly insets: true;
    readonly isChangingStyle: false;
    readonly isChatting: false;
    readonly isCoarsePointer: true;
    readonly isDebugMode: true;
    readonly isFocused: true;
    readonly isFocusMode: true;
    readonly isGridMode: true;
    readonly isHoveringCanvas: false;
    readonly isPenMode: false;
    readonly isReadonly: true;
    readonly isToolLocked: true;
    readonly meta: false;
    readonly opacityForNextShape: false;
    readonly openMenus: false;
    readonly screenBounds: true;
    readonly scribbles: false;
    readonly stylesForNextShape: false;
    readonly typeName: false;
    readonly zoomBrush: false;
};
/**
 * Extracts only the properties from a TLInstance that should be preserved
 * between browser sessions, filtering out temporary state.
 *
 * @param val - The TLInstance to filter, or null/undefined
 * @returns A partial TLInstance containing only preservable properties, or null
 *
 * @internal
 */
export declare function pluckPreservingValues(val?: null | TLInstance): null | Partial<TLInstance>;
/**
 * A unique identifier for TLInstance records.
 *
 * TLInstance IDs are always the constant 'instance:instance' since there
 * is exactly one instance record per browser tab.
 *
 * @public
 */
export type TLInstanceId = RecordId<TLInstance>;
/**
 * Validator for TLInstanceId values. Ensures the ID follows the correct
 * format for instance records.
 *
 * @example
 * ```ts
 * const isValid = instanceIdValidator.isValid('instance:instance') // true
 * const isValid2 = instanceIdValidator.isValid('invalid') // false
 * ```
 *
 * @public
 */
export declare const instanceIdValidator: T.Validator<TLInstanceId>;
/**
 * Creates the record type definition for TLInstance records, including validation
 * and default properties. The function takes a map of available style properties
 * to configure validation for the stylesForNextShape field.
 *
 * @param stylesById - Map of style property IDs to their corresponding StyleProp definitions
 * @returns A configured RecordType for TLInstance records
 *
 * @example
 * ```ts
 * const stylesMap = new Map([['color', DefaultColorStyle]])
 * const InstanceRecordType = createInstanceRecordType(stylesMap)
 *
 * const instance = InstanceRecordType.create({
 *   id: 'instance:instance',
 *   currentPageId: 'page:page1'
 * })
 * ```
 *
 * @public
 */
export declare function createInstanceRecordType(stylesById: Map<string, StyleProp<unknown>>): import("@tldraw/store").RecordType<TLInstance, "currentPageId">;
/**
 * Migration version identifiers for TLInstance records. Each version represents
 * a schema change that requires data transformation when loading older documents.
 *
 * The versions track the evolution of the instance record structure over time,
 * enabling backward and forward compatibility.
 *
 * @public
 */
export declare const instanceVersions: {
    readonly AddChat: "com.tldraw.instance/14";
    readonly AddDuplicateProps: "com.tldraw.instance/24";
    readonly AddFollowingUserId: "com.tldraw.instance/6";
    readonly AddHighlightedUserIds: "com.tldraw.instance/15";
    readonly AddHoveringCanvas: "com.tldraw.instance/21";
    readonly AddInset: "com.tldraw.instance/23";
    readonly AddIsPenModeAndIsGridMode: "com.tldraw.instance/12";
    readonly AddLabelColor: "com.tldraw.instance/5";
    readonly AddLonelyProperties: "com.tldraw.instance/19";
    readonly AddMeta: "com.tldraw.instance/17";
    readonly AddScribbleDelay: "com.tldraw.instance/10";
    readonly AddScribbles: "com.tldraw.instance/22";
    readonly AddToolLockMode: "com.tldraw.instance/3";
    readonly AddTransparentExportBgs: "com.tldraw.instance/1";
    readonly AddVerticalAlign: "com.tldraw.instance/9";
    readonly AddZoom: "com.tldraw.instance/8";
    readonly HoistOpacity: "com.tldraw.instance/13";
    readonly ReadOnlyReadonly: "com.tldraw.instance/20";
    readonly RemoveAlignJustify: "com.tldraw.instance/7";
    readonly RemoveCanMoveCamera: "com.tldraw.instance/25";
    readonly RemoveCursorColor: "com.tldraw.instance/18";
    readonly RemoveDialog: "com.tldraw.instance/2";
    readonly RemoveExtraPropsForNextShape: "com.tldraw.instance/4";
    readonly RemoveUserId: "com.tldraw.instance/11";
    readonly ReplacePropsForNextShapeWithStylesForNextShape: "com.tldraw.instance/16";
};
/**
 * Migration sequence for TLInstance records. Defines how to transform instance
 * records between different schema versions, ensuring data compatibility when
 * loading documents created with different versions of tldraw.
 *
 * Each migration includes an 'up' function to migrate forward and optionally
 * a 'down' function for reverse migration.
 *
 * @example
 * ```ts
 * // Migrations are applied automatically when loading documents
 * const migratedInstance = instanceMigrations.migrate(oldInstance, targetVersion)
 * ```
 *
 * @public
 */
export declare const instanceMigrations: import("@tldraw/store").MigrationSequence;
/**
 * The constant ID used for the singleton TLInstance record.
 *
 * Since each browser tab has exactly one instance, this constant ID
 * is used universally across the application.
 *
 * @example
 * ```ts
 * const instance = store.get(TLINSTANCE_ID)
 * if (instance) {
 *   console.log('Current page:', instance.currentPageId)
 * }
 * ```
 *
 * @public
 */
export declare const TLINSTANCE_ID: TLInstanceId;
//# sourceMappingURL=TLInstance.d.ts.map