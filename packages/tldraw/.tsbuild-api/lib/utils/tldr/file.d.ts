import { Editor, MigrationFailureReason, Result, SerializedSchema, TLSchema, TLStore, UnknownRecord } from '@tldraw/editor';
import { TLUiToastsContextType } from '../../ui/context/toasts';
import { TLUiTranslationKey } from '../../ui/hooks/useTranslation/TLUiTranslationKey';
/** @public */
export declare const TLDRAW_FILE_MIMETYPE: "application/vnd.tldraw+json";
/** @public */
export declare const TLDRAW_FILE_EXTENSION: ".tldr";
/** @public */
export interface TldrawFile {
    tldrawFileFormatVersion: number;
    schema: SerializedSchema;
    records: UnknownRecord[];
}
/** @public */
export declare function isV1File(data: any): boolean;
/** @public */
export type TldrawFileParseError = {
    cause: unknown;
    type: 'invalidRecords';
} | {
    cause: unknown;
    type: 'notATldrawFile';
} | {
    data: any;
    type: 'v1File';
} | {
    reason: MigrationFailureReason;
    type: 'migrationFailed';
} | {
    type: 'fileFormatVersionTooNew';
    version: number;
};
/** @public */
export declare function parseTldrawJsonFile({ json, schema, }: {
    json: string;
    schema: TLSchema;
}): Result<TLStore, TldrawFileParseError>;
/** @public */
export declare function serializeTldrawJson(editor: Editor): Promise<string>;
/** @public */
export declare function serializeTldrawJsonBlob(editor: Editor): Promise<Blob>;
/** @internal */
export declare function parseAndLoadDocument(editor: Editor, document: string, msg: (id: Exclude<string, TLUiTranslationKey> | TLUiTranslationKey) => string, addToast: TLUiToastsContextType['addToast'], onV1FileLoad?: () => void, forceDarkMode?: boolean): Promise<void>;
//# sourceMappingURL=file.d.ts.map