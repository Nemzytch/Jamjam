import { VecLike } from '@tldraw/editor';
import { TLUiEventSource } from '../context/events';
/** @public */
export declare const isValidHttpURL: (url: string) => boolean;
/** @public */
export declare function useMenuClipboardEvents(): {
    copy: (source: TLUiEventSource) => Promise<void>;
    cut: (source: TLUiEventSource) => Promise<void>;
    paste: (data: DataTransfer | ClipboardItem[], source: TLUiEventSource, point?: VecLike) => Promise<void>;
};
/** @public */
export declare function useNativeClipboardEvents(): void;
//# sourceMappingURL=useClipboardEvents.d.ts.map