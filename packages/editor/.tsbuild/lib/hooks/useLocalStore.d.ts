import { TLStoreSnapshot } from '@tldraw/tlschema';
import { TLEditorSnapshot } from '../config/TLEditorSnapshot';
import { TLStoreOptions } from '../config/createTLStore';
import { TLStoreWithStatus } from '../utils/sync/StoreWithStatus';
/** @internal */
export declare function useLocalStore(options: {
    persistenceKey?: string;
    sessionId?: string;
    snapshot?: TLEditorSnapshot | TLStoreSnapshot;
} & TLStoreOptions): TLStoreWithStatus;
//# sourceMappingURL=useLocalStore.d.ts.map