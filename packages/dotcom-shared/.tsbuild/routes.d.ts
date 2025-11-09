/** @public */
export declare const ROOM_OPEN_MODE: {
    readonly READ_ONLY: "readonly";
    readonly READ_ONLY_LEGACY: "readonly-legacy";
    readonly READ_WRITE: "read-write";
};
export type RoomOpenMode = (typeof ROOM_OPEN_MODE)[keyof typeof ROOM_OPEN_MODE];
/** @public */
export declare const READ_ONLY_PREFIX = "ro";
/** @public */
export declare const READ_ONLY_LEGACY_PREFIX = "v";
/** @public */
export declare const ROOM_PREFIX = "r";
/** @public */
export declare const SNAPSHOT_PREFIX = "s";
/** @public */
export declare const FILE_PREFIX = "f";
/** @public */
export declare const PUBLISH_PREFIX = "p";
/** @public */
export declare const LOCAL_FILE_PREFIX = "lf";
/** @public */
export declare const RoomOpenModeToPath: Record<RoomOpenMode, string>;
/** @public */
export declare const APP_ASSET_UPLOAD_ENDPOINT = "/api/app/uploads/";
//# sourceMappingURL=routes.d.ts.map