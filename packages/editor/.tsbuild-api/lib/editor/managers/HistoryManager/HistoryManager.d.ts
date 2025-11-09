import { RecordsDiff, Store, UnknownRecord } from '@tldraw/store';
import { TLHistoryBatchOptions, TLHistoryEntry } from '../../types/history-types';
/** @public */
export declare class HistoryManager<R extends UnknownRecord> {
    private readonly store;
    readonly dispose: () => void;
    private state;
    private readonly pendingDiff;
    private stacks;
    private readonly annotateError;
    constructor(opts: {
        annotateError?(error: unknown): void;
        store: Store<R>;
    });
    private flushPendingDiff;
    getNumUndos(): number;
    getNumRedos(): number;
    /** @internal */
    _isInBatch: boolean;
    batch(fn: () => void, opts?: TLHistoryBatchOptions): this;
    _undo({ pushToRedoStack, toMark }: {
        pushToRedoStack: boolean;
        toMark?: string;
    }): this;
    undo(): this;
    redo(): this;
    bail(): this;
    bailToMark(id: string): this;
    squashToMark(id: string): this;
    /** @internal */
    _mark(id: string): void;
    clear(): void;
    /** @internal */
    getMarkIdMatching(idSubstring: string): null | string;
    /** @internal */
    debug(): {
        pendingDiff: {
            diff: RecordsDiff<R>;
            isEmpty: boolean;
        };
        redos: (NonNullable<TLHistoryEntry<R>> | undefined)[];
        state: string;
        undos: (NonNullable<TLHistoryEntry<R>> | undefined)[];
    };
}
export type Stack<T> = EmptyStackItem<T> | StackItem<T>;
export declare function stack<T>(items?: Array<T>): Stack<T>;
declare class EmptyStackItem<T> implements Iterable<T> {
    readonly length = 0;
    readonly head: null;
    readonly tail: Stack<T>;
    push(head: T): Stack<T>;
    toArray(): [];
    [Symbol.iterator](): {
        next(): {
            done: true;
            value: undefined;
        };
    };
}
declare class StackItem<T> implements Iterable<T> {
    readonly head: T;
    readonly tail: Stack<T>;
    length: number;
    constructor(head: T, tail: Stack<T>);
    push(head: T): Stack<T>;
    toArray(): (NonNullable<T> | undefined)[];
    [Symbol.iterator](): {
        next(): {
            done: false;
            value: NonNullable<T>;
        } | {
            done: true;
            value: undefined;
        };
    };
}
export {};
//# sourceMappingURL=HistoryManager.d.ts.map