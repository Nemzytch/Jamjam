import { T } from '@tldraw/validate';
/**
 * A user of tldraw
 *
 * @public
 */
export interface TLUserPreferences {
    id: string;
    name?: string | null;
    color?: string | null;
    locale?: string | null;
    animationSpeed?: number | null;
    areKeyboardShortcutsEnabled?: boolean | null;
    edgeScrollSpeed?: number | null;
    colorScheme?: 'light' | 'dark' | 'system';
    isSnapMode?: boolean | null;
    isWrapMode?: boolean | null;
    isDynamicSizeMode?: boolean | null;
    isPasteAtCursorMode?: boolean | null;
    enhancedA11yMode?: boolean | null;
    inputMode?: 'trackpad' | 'mouse' | null;
}
/** @public */
export declare const userTypeValidator: T.Validator<TLUserPreferences>;
/** @internal */
export declare const USER_COLORS: readonly ["#FF802B", "#EC5E41", "#F2555A", "#F04F88", "#E34BA9", "#BD54C6", "#9D5BD2", "#7B66DC", "#02B1CC", "#11B3A3", "#39B178", "#55B467"];
/** @internal */
export declare function userPrefersReducedMotion(): boolean;
/** @public */
export declare const defaultUserPreferences: Readonly<{
    name: "";
    locale: "id" | "ms" | "ca" | "cs" | "da" | "de" | "en" | "es" | "tl" | "fr" | "gl" | "hr" | "it" | "hu" | "nl" | "no" | "pl" | "pt-br" | "pt-pt" | "ro" | "sl" | "so" | "fi" | "sv" | "vi" | "tr" | "el" | "ru" | "uk" | "he" | "ur" | "ar" | "fa" | "ne" | "mr" | "hi-in" | "bn" | "pa" | "gu-in" | "ta" | "te" | "kn" | "ml" | "th" | "km-kh" | "ko-kr" | "ja" | "zh-cn" | "zh-tw";
    color: "#FF802B" | "#EC5E41" | "#F2555A" | "#F04F88" | "#E34BA9" | "#BD54C6" | "#9D5BD2" | "#7B66DC" | "#02B1CC" | "#11B3A3" | "#39B178" | "#55B467";
    edgeScrollSpeed: 1;
    animationSpeed: 0 | 1;
    areKeyboardShortcutsEnabled: true;
    isSnapMode: false;
    isWrapMode: false;
    isDynamicSizeMode: false;
    isPasteAtCursorMode: false;
    enhancedA11yMode: false;
    colorScheme: "light";
    inputMode: null;
}>;
/** @public */
export declare function getFreshUserPreferences(): TLUserPreferences;
/** @public */
export declare function setUserPreferences(user: TLUserPreferences): void;
/** @public */
export declare function getUserPreferences(): TLUserPreferences;
//# sourceMappingURL=TLUserPreferences.d.ts.map