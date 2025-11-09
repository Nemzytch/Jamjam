import { Editor, TLImageExportOptions, TLShapeId } from '@tldraw/editor';
export declare function exportToString(editor: Editor, ids: TLShapeId[], format: 'json' | 'svg', opts?: TLImageExportOptions): Promise<string>;
export declare function exportToImagePromiseForClipboard(editor: Editor, ids: TLShapeId[], opts?: TLImageExportOptions): {
    blobPromise: Promise<Blob>;
    mimeType: string;
};
//# sourceMappingURL=export.d.ts.map