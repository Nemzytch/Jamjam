import { TLUserPreferences } from '../../../config/TLUserPreferences';
import { TLUser } from '../../../config/createTLUser';
/** @public */
export declare class UserPreferencesManager {
    private readonly user;
    private readonly inferDarkMode;
    systemColorScheme: import("@tldraw/state").Atom<"light" | "dark", unknown>;
    disposables: Set<() => void>;
    dispose(): void;
    constructor(user: TLUser, inferDarkMode: boolean);
    updateUserPreferences(userPreferences: Partial<TLUserPreferences>): void;
    getUserPreferences(): {
        id: string;
        name: string;
        locale: string;
        color: string;
        animationSpeed: number;
        areKeyboardShortcutsEnabled: boolean;
        isSnapMode: boolean;
        colorScheme: "light" | "dark" | "system" | undefined;
        isDarkMode: boolean;
        isWrapMode: boolean;
        isDynamicResizeMode: boolean;
        enhancedA11yMode: boolean;
        inputMode: "trackpad" | "mouse" | null;
    };
    getIsDarkMode(): boolean;
    /**
     * The speed at which the user can scroll by dragging toward the edge of the screen.
     */
    getEdgeScrollSpeed(): number;
    getAnimationSpeed(): number;
    getAreKeyboardShortcutsEnabled(): boolean;
    getId(): string;
    getName(): string;
    getLocale(): string;
    getColor(): string;
    getIsSnapMode(): boolean;
    getIsWrapMode(): boolean;
    getIsDynamicResizeMode(): boolean;
    getIsPasteAtCursorMode(): boolean;
    getEnhancedA11yMode(): boolean;
    getInputMode(): "trackpad" | "mouse" | null;
}
//# sourceMappingURL=UserPreferencesManager.d.ts.map