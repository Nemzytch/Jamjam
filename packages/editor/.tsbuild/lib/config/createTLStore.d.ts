import { Signal } from '@tldraw/state';
import { HistoryEntry, MigrationSequence, SerializedStore, StoreSchema } from '@tldraw/store';
import { TLAssetStore, TLRecord, TLStore, TLStoreProps, TLStoreSnapshot } from '@tldraw/tlschema';
import { Editor } from '../editor/Editor';
import { TLEditorSnapshot } from './TLEditorSnapshot';
import { TLAnyBindingUtilConstructor } from './defaultBindings';
import { TLAnyShapeUtilConstructor } from './defaultShapes';
/** @public */
export interface TLStoreBaseOptions {
    /** The initial data for the store. */
    initialData?: SerializedStore<TLRecord>;
    /** A snapshot of initial data to migrate and load into the store. */
    snapshot?: Partial<TLEditorSnapshot> | TLStoreSnapshot;
    /** The default name for the store. */
    defaultName?: string;
    /** How should this store upload & resolve assets? */
    assets?: TLAssetStore;
    /** Called when the store is connected to an {@link Editor}. */
    onMount?(editor: Editor): void | (() => void);
}
/** @public */
export type TLStoreSchemaOptions = {
    schema?: StoreSchema<TLRecord, TLStoreProps>;
} | {
    shapeUtils?: readonly TLAnyShapeUtilConstructor[];
    migrations?: readonly MigrationSequence[];
    bindingUtils?: readonly TLAnyBindingUtilConstructor[];
};
/** @public */
export type TLStoreOptions = TLStoreBaseOptions & {
    id?: string;
    /** Collaboration options for the store. */
    collaboration?: {
        status: Signal<'online' | 'offline'> | null;
        mode?: Signal<'readonly' | 'readwrite'> | null;
    };
} & TLStoreSchemaOptions;
/** @public */
export type TLStoreEventInfo = HistoryEntry<TLRecord>;
/** @public */
export declare const inlineBase64AssetStore: TLAssetStore;
/**
 * A helper for creating a TLStore schema from either an object with shapeUtils, bindingUtils, and
 * migrations, or a schema.
 *
 * @param opts - Options for creating the schema.
 *
 * @public
 */
export declare function createTLSchemaFromUtils(opts: TLStoreSchemaOptions): StoreSchema<TLRecord, TLStoreProps>;
/**
 * A helper for creating a TLStore.
 *
 * @param opts - Options for creating the store.
 *
 * @public
 */
export declare function createTLStore({ initialData, defaultName, id, assets, onMount, collaboration, ...rest }?: TLStoreOptions): TLStore;
//# sourceMappingURL=createTLStore.d.ts.map