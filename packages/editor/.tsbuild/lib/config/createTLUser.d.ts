import { Signal } from '@tldraw/state';
import { TLUserPreferences } from './TLUserPreferences';
/** @public */
export interface TLUser {
    readonly userPreferences: Signal<TLUserPreferences>;
    readonly setUserPreferences: (userPreferences: TLUserPreferences) => void;
}
/** @public */
export declare function createTLUser(opts?: {
    userPreferences?: Signal<TLUserPreferences>;
    setUserPreferences?: (userPreferences: TLUserPreferences) => void;
}): TLUser;
/**
 * @public
 */
export declare function useTldrawUser(opts: {
    userPreferences?: Signal<TLUserPreferences> | TLUserPreferences;
    setUserPreferences?: (userPreferences: TLUserPreferences) => void;
}): TLUser;
//# sourceMappingURL=createTLUser.d.ts.map