import { ZRowUpdate, ZStoreData } from './types';
export declare class OptimisticAppStore {
    private _gold_store;
    private _optimisticStore;
    epoch: number;
    constructor();
    initialize(data: ZStoreData, optimisticUpdates?: Array<{
        updates: ZRowUpdate[];
        mutationId: string;
    }>): void;
    private store;
    getCommittedData(): ZStoreData | null;
    getOptimisticUpdates(): {
        updates: ZRowUpdate[];
        mutationId: string;
    }[];
    updateCommittedData(data: ZRowUpdate): void;
    getFullData(): ZStoreData | null;
    updateOptimisticData(updates: ZRowUpdate[], mutationId: string): void;
    commitMutations(mutationIds: string[]): void;
    rejectMutation(mutationId: string): void;
    commitLsn(lsn: string): void;
    applyUpdate(prev: ZStoreData, update: ZRowUpdate): ZStoreData;
}
//# sourceMappingURL=OptimisticAppStore.d.ts.map