import { AtomMap, RecordType, SerializedSchema, StoreSchema, UnknownRecord } from '@tldraw/store';
import { Result } from '@tldraw/utils';
import { RoomSession } from './RoomSession';
import { TLSyncLog } from './TLSocketRoom';
import { TLSyncErrorCloseEventReason } from './TLSyncClient';
import { NetworkDiff, ObjectDiff } from './diff';
import { TLSocketClientSentEvent, TLSocketServerSentEvent } from './protocol';
/**
 * WebSocket interface for server-side room connections. This defines the contract
 * that socket implementations must follow to work with TLSyncRoom.
 *
 * @internal
 */
export interface TLRoomSocket<R extends UnknownRecord> {
    /**
     * Whether the socket connection is currently open and ready to send messages.
     */
    isOpen: boolean;
    /**
     * Send a message to the connected client through this socket.
     *
     * @param msg - The server-sent event message to transmit
     */
    sendMessage(msg: TLSocketServerSentEvent<R>): void;
    /**
     * Close the socket connection with optional status code and reason.
     *
     * @param code - WebSocket close code (optional)
     * @param reason - Human-readable close reason (optional)
     */
    close(code?: number, reason?: string): void;
}
/**
 * The maximum number of tombstone records to keep in memory. Tombstones track
 * deleted records to prevent resurrection during sync operations.
 * @public
 */
export declare const MAX_TOMBSTONES = 3000;
/**
 * The number of tombstones to delete when pruning occurs after reaching MAX_TOMBSTONES.
 * This buffer prevents frequent pruning operations.
 * @public
 */
export declare const TOMBSTONE_PRUNE_BUFFER_SIZE = 300;
/**
 * The minimum time interval (in milliseconds) between sending batched data messages
 * to clients. This debouncing prevents overwhelming clients with rapid updates.
 * @public
 */
export declare const DATA_MESSAGE_DEBOUNCE_INTERVAL: number;
/**
 * Represents the state of a document record within a sync room, including
 * its current data and the clock value when it was last modified.
 *
 * @internal
 */
export declare class DocumentState<R extends UnknownRecord> {
    readonly state: R;
    readonly lastChangedClock: number;
    private readonly recordType;
    /**
     * Create a DocumentState instance without validating the record data.
     * Used for performance when validation has already been performed.
     *
     * @param state - The record data
     * @param lastChangedClock - Clock value when this record was last modified
     * @param recordType - The record type definition for validation
     * @returns A new DocumentState instance
     */
    static createWithoutValidating<R extends UnknownRecord>(state: R, lastChangedClock: number, recordType: RecordType<R, any>): DocumentState<R>;
    /**
     * Create a DocumentState instance with validation of the record data.
     *
     * @param state - The record data to validate
     * @param lastChangedClock - Clock value when this record was last modified
     * @param recordType - The record type definition for validation
     * @returns Result containing the DocumentState or validation error
     */
    static createAndValidate<R extends UnknownRecord>(state: R, lastChangedClock: number, recordType: RecordType<R, any>): Result<DocumentState<R>, Error>;
    private constructor();
    /**
     * Replace the current state with new state and calculate the diff.
     *
     * @param state - The new record state
     * @param clock - The new clock value
     * @param legacyAppendMode - If true, string append operations will be converted to Put operations
     * @returns Result containing the diff and new DocumentState, or null if no changes, or validation error
     */
    replaceState(state: R, clock: number, legacyAppendMode?: boolean): Result<[ObjectDiff, DocumentState<R>] | null, Error>;
    /**
     * Apply a diff to the current state and return the resulting changes.
     *
     * @param diff - The object diff to apply
     * @param clock - The new clock value
     * @param legacyAppendMode - If true, string append operations will be converted to Put operations
     * @returns Result containing the final diff and new DocumentState, or null if no changes, or validation error
     */
    mergeDiff(diff: ObjectDiff, clock: number, legacyAppendMode?: boolean): Result<[ObjectDiff, DocumentState<R>] | null, Error>;
}
/**
 * Snapshot of a room's complete state that can be persisted and restored.
 * Contains all documents, tombstones, and metadata needed to reconstruct the room.
 *
 * @public
 */
export interface RoomSnapshot {
    /**
     * The current logical clock value for the room
     */
    clock: number;
    /**
     * Clock value when document data was last changed (optional for backwards compatibility)
     */
    documentClock?: number;
    /**
     * Array of all document records with their last modification clocks
     */
    documents: Array<{
        state: UnknownRecord;
        lastChangedClock: number;
    }>;
    /**
     * Map of deleted record IDs to their deletion clock values (optional)
     */
    tombstones?: Record<string, number>;
    /**
     * Clock value where tombstone history begins - older deletions are not tracked (optional)
     */
    tombstoneHistoryStartsAtClock?: number;
    /**
     * Serialized schema used when creating this snapshot (optional)
     */
    schema?: SerializedSchema;
}
/**
 * A collaborative workspace that manages multiple client sessions and synchronizes
 * document changes between them. The room serves as the authoritative source for
 * all document state and handles conflict resolution, schema migrations, and
 * real-time data distribution.
 *
 * @example
 * ```ts
 * const room = new TLSyncRoom({
 *   schema: mySchema,
 *   onDataChange: () => saveToDatabase(room.getSnapshot()),
 *   onPresenceChange: () => updateLiveCursors()
 * })
 *
 * // Handle new client connections
 * room.handleNewSession({
 *   sessionId: 'user-123',
 *   socket: webSocketAdapter,
 *   meta: { userId: '123', name: 'Alice' },
 *   isReadonly: false
 * })
 * ```
 *
 * @internal
 */
export declare class TLSyncRoom<R extends UnknownRecord, SessionMeta> {
    readonly sessions: Map<string, RoomSession<R, SessionMeta>>;
    pruneSessions: () => void;
    private disposables;
    private _isClosed;
    /**
     * Close the room and clean up all resources. Disconnects all sessions
     * and stops background processes.
     */
    close(): void;
    /**
     * Check if the room has been closed and is no longer accepting connections.
     *
     * @returns True if the room is closed
     */
    isClosed(): boolean;
    readonly events: import("nanoevents").Emitter<{
        room_became_empty(): void;
        session_removed(args: {
            sessionId: string;
            meta: SessionMeta;
        }): void;
    }>;
    /** @internal */
    documents: AtomMap<string, DocumentState<R>>;
    tombstones: AtomMap<string, number>;
    clock: number;
    documentClock: number;
    tombstoneHistoryStartsAtClock: number;
    readonly serializedSchema: SerializedSchema;
    readonly documentTypes: Set<string>;
    readonly presenceType: RecordType<R, any> | null;
    private log?;
    readonly schema: StoreSchema<R, any>;
    private onDataChange;
    private onPresenceChange;
    constructor(opts: {
        log?: TLSyncLog;
        schema: StoreSchema<R, any>;
        snapshot?: RoomSnapshot;
        onDataChange?(): void;
        onPresenceChange?(): void;
    });
    private didSchedulePrune;
    private pruneTombstones;
    private getDocument;
    private addDocument;
    private removeDocument;
    /**
     * Get a complete snapshot of the current room state that can be persisted
     * and later used to restore the room.
     *
     * @returns Room snapshot containing all documents, tombstones, and metadata
     * @example
     * ```ts
     * const snapshot = room.getSnapshot()
     * await database.saveRoomSnapshot(roomId, snapshot)
     *
     * // Later, restore from snapshot
     * const restoredRoom = new TLSyncRoom({
     *   schema: mySchema,
     *   snapshot: snapshot
     * })
     * ```
     */
    getSnapshot(): RoomSnapshot;
    /**
     * Send a message to a particular client. Debounces data events
     *
     * @param sessionId - The id of the session to send the message to.
     * @param message - The message to send.
     */
    private sendMessage;
    _flushDataMessages(sessionId: string): void;
    /** @internal */
    private removeSession;
    private cancelSession;
    /**
     * Broadcast a patch to all connected clients except the one with the sessionId provided.
     * Automatically handles schema migration for clients on different versions.
     *
     * @param message - The broadcast message
     *   - diff - The network diff to broadcast to all clients
     *   - sourceSessionId - Optional ID of the session that originated this change (excluded from broadcast)
     * @returns This room instance for method chaining
     * @example
     * ```ts
     * room.broadcastPatch({
     *   diff: { 'shape:123': [RecordOpType.Put, newShapeData] },
     *   sourceSessionId: 'user-456' // This user won't receive the broadcast
     * })
     * ```
     */
    broadcastPatch(message: {
        diff: NetworkDiff<R>;
        sourceSessionId?: string;
    }): this;
    /**
     * Send a custom message to a connected client. Useful for application-specific
     * communication that doesn't involve document synchronization.
     *
     * @param sessionId - The ID of the session to send the message to
     * @param data - The custom payload to send (will be JSON serialized)
     * @example
     * ```ts
     * // Send a custom notification
     * room.sendCustomMessage('user-123', {
     *   type: 'notification',
     *   message: 'Document saved successfully'
     * })
     *
     * // Send user-specific data
     * room.sendCustomMessage('user-456', {
     *   type: 'user_permissions',
     *   canEdit: true,
     *   canDelete: false
     * })
     * ```
     */
    sendCustomMessage(sessionId: string, data: any): void;
    /**
     * Register a new client session with the room. The session will be in an awaiting
     * state until it sends a connect message with protocol handshake.
     *
     * @param opts - Session configuration
     *   - sessionId - Unique identifier for this session
     *   - socket - WebSocket adapter for communication
     *   - meta - Application-specific metadata for this session
     *   - isReadonly - Whether this session can modify documents
     * @returns This room instance for method chaining
     * @example
     * ```ts
     * room.handleNewSession({
     *   sessionId: crypto.randomUUID(),
     *   socket: new WebSocketAdapter(ws),
     *   meta: { userId: '123', name: 'Alice', avatar: 'url' },
     *   isReadonly: !hasEditPermission
     * })
     * ```
     *
     * @internal
     */
    handleNewSession(opts: {
        sessionId: string;
        socket: TLRoomSocket<R>;
        meta: SessionMeta;
        isReadonly: boolean;
    }): this;
    /**
     * Checks if all connected sessions support string append operations (protocol version 8+).
     * If any client is on an older version, returns false to enable legacy append mode.
     *
     * @returns True if all connected sessions are on protocol version 8 or higher
     */
    getCanEmitStringAppend(): boolean;
    /**
     * When we send a diff to a client, if that client is on a lower version than us, we need to make
     * the diff compatible with their version. At the moment this means migrating each affected record
     * to the client's version and sending the whole record again. We can optimize this later by
     * keeping the previous versions of records around long enough to recalculate these diffs for
     * older client versions.
     */
    private migrateDiffForSession;
    /**
     * Process an incoming message from a client session. Handles connection requests,
     * data synchronization pushes, and ping/pong for connection health.
     *
     * @param sessionId - The ID of the session that sent the message
     * @param message - The client message to process
     * @example
     * ```ts
     * // Typically called by WebSocket message handlers
     * websocket.onMessage((data) => {
     *   const message = JSON.parse(data)
     *   room.handleMessage(sessionId, message)
     * })
     * ```
     */
    handleMessage(sessionId: string, message: TLSocketClientSentEvent<R>): Promise<void>;
    /**
     * Reject and disconnect a session due to incompatibility or other fatal errors.
     * Sends appropriate error messages before closing the connection.
     *
     * @param sessionId - The session to reject
     * @param fatalReason - The reason for rejection (optional)
     * @example
     * ```ts
     * // Reject due to version mismatch
     * room.rejectSession('user-123', TLSyncErrorCloseEventReason.CLIENT_TOO_OLD)
     *
     * // Reject due to permission issue
     * room.rejectSession('user-456', 'Insufficient permissions')
     * ```
     */
    rejectSession(sessionId: string, fatalReason?: TLSyncErrorCloseEventReason | string): void;
    private handleConnectRequest;
    private handlePushRequest;
    /**
     * Handle the event when a client disconnects. Cleans up the session and
     * removes any presence information.
     *
     * @param sessionId - The session that disconnected
     * @example
     * ```ts
     * websocket.onClose(() => {
     *   room.handleClose(sessionId)
     * })
     * ```
     */
    handleClose(sessionId: string): void;
    /**
     * Apply changes to the room's store in a transactional way. Changes are
     * automatically synchronized to all connected clients.
     *
     * @param updater - Function that receives store methods to make changes
     * @returns Promise that resolves when the transaction is complete
     * @example
     * ```ts
     * // Add multiple shapes atomically
     * await room.updateStore((store) => {
     *   store.put(createShape({ type: 'geo', x: 100, y: 100 }))
     *   store.put(createShape({ type: 'text', x: 200, y: 200 }))
     * })
     *
     * // Async operations are supported
     * await room.updateStore(async (store) => {
     *   const template = await loadTemplate()
     *   template.shapes.forEach(shape => store.put(shape))
     * })
     * ```
     */
    updateStore(updater: (store: RoomStoreMethods<R>) => void | Promise<void>): Promise<void>;
}
/**
 * Interface for making transactional changes to room store data. Used within
 * updateStore transactions to modify documents atomically.
 *
 * @example
 * ```ts
 * await room.updateStore((store) => {
 *   const shape = store.get('shape:123')
 *   if (shape) {
 *     store.put({ ...shape, x: shape.x + 10 })
 *   }
 *   store.delete('shape:456')
 * })
 * ```
 *
 * @public
 */
export interface RoomStoreMethods<R extends UnknownRecord = UnknownRecord> {
    /**
     * Add or update a record in the store.
     *
     * @param record - The record to store
     */
    put(record: R): void;
    /**
     * Delete a record from the store.
     *
     * @param recordOrId - The record or record ID to delete
     */
    delete(recordOrId: R | string): void;
    /**
     * Get a record by its ID.
     *
     * @param id - The record ID
     * @returns The record or null if not found
     */
    get(id: string): R | null;
    /**
     * Get all records in the store.
     *
     * @returns Array of all records
     */
    getAll(): R[];
}
//# sourceMappingURL=TLSyncRoom.d.ts.map