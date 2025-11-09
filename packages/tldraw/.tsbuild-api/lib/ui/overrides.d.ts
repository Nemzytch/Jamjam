import { Editor } from '@tldraw/editor';
import { ActionsProviderProps, TLUiActionsContextType } from './context/actions';
import { TLUiToolsContextType, TLUiToolsProviderProps } from './hooks/useTools';
import { TLUiTranslationProviderProps } from './hooks/useTranslation/useTranslation';
export declare const MimeTypeContext: import("react").Context<string[] | undefined>;
/** @public */
export declare function useDefaultHelpers(): {
    addDialog: (dialog: Omit<import("./context/dialogs").TLUiDialog, "id"> & {
        id?: string;
    }) => string;
    addToast: (toast: Omit<import("./context/toasts").TLUiToast, "id"> & {
        id?: string;
    }) => string;
    clearDialogs: () => void;
    clearToasts: () => void;
    copy: (source: import("./context/events").TLUiEventSource) => Promise<void>;
    copyAs: (ids: import("@tldraw/editor").TLShapeId[], format?: import("../..").TLCopyType) => void;
    cut: (source: import("./context/events").TLUiEventSource) => Promise<void>;
    exportAs: (ids: import("@tldraw/editor").TLShapeId[], opts?: {
        format?: import("@tldraw/editor").TLExportType;
        name?: string;
        scale?: number;
    }) => void;
    getEmbedDefinition: (url: string) => import("../..").TLEmbedResult;
    insertMedia: () => Promise<void>;
    isMobile: boolean;
    msg: (id?: Exclude<string, import("../..").TLUiTranslationKey> | string) => string;
    paste: (data: ClipboardItem[] | DataTransfer, source: import("./context/events").TLUiEventSource, point?: import("@tldraw/editor").VecLike) => Promise<void>;
    printSelectionOrPages: () => Promise<void>;
    removeDialog: (id: string) => string;
    removeToast: (id: import("./context/toasts").TLUiToast["id"]) => string;
    replaceImage: () => Promise<void>;
    replaceVideo: () => Promise<void>;
};
/** @public */
export type TLUiOverrideHelpers = ReturnType<typeof useDefaultHelpers>;
/** @public */
export interface TLUiOverrides {
    actions?(editor: Editor, actions: TLUiActionsContextType, helpers: TLUiOverrideHelpers): TLUiActionsContextType;
    tools?(editor: Editor, tools: TLUiToolsContextType, helpers: TLUiOverrideHelpers): TLUiToolsContextType;
    translations?: TLUiTranslationProviderProps['overrides'];
}
export interface TLUiOverridesWithoutDefaults {
    actions?: ActionsProviderProps['overrides'];
    tools?: TLUiToolsProviderProps['overrides'];
    translations?: TLUiTranslationProviderProps['overrides'];
}
export declare function mergeOverrides(overrides: TLUiOverrides[], defaultHelpers: TLUiOverrideHelpers): TLUiOverridesWithoutDefaults;
/** @internal */
export declare function useMergedTranslationOverrides(overrides?: TLUiOverrides | TLUiOverrides[]): NonNullable<TLUiTranslationProviderProps['overrides']>;
export declare function useMergedOverrides(overrides?: TLUiOverrides | TLUiOverrides[]): TLUiOverridesWithoutDefaults;
//# sourceMappingURL=overrides.d.ts.map