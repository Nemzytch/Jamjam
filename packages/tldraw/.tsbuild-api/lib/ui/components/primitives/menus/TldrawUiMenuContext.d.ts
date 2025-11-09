import { TLUiEventSource } from '../../../context/events';
/** @public */
export type TLUiMenuContextType = 'context-menu' | 'helper-buttons' | 'icons' | 'keyboard-shortcuts' | 'menu' | 'small-icons' | 'toolbar-overflow' | 'toolbar';
/** @public */
export declare function useTldrawUiMenuContext(): {
    sourceId: TLUiEventSource;
    type: TLUiMenuContextType;
};
/** @public */
export interface TLUiMenuContextProviderProps {
    type: TLUiMenuContextType;
    sourceId: TLUiEventSource;
    children: React.ReactNode;
}
/** @public @react */
export declare function TldrawUiMenuContextProvider({ type, sourceId, children, }: TLUiMenuContextProviderProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=TldrawUiMenuContext.d.ts.map