import { ReactNode } from 'react';
/** @public */
export interface TLUiMenuSubmenuProps<Translation extends string = string> {
    id: string;
    label?: {
        [key: string]: Translation;
    } | Translation;
    disabled?: boolean;
    children: ReactNode;
    size?: 'medium' | 'small' | 'tiny' | 'wide';
}
/** @public @react */
export declare function TldrawUiMenuSubmenu<Translation extends string = string>({ id, disabled, label, size, children, }: TLUiMenuSubmenuProps<Translation>): boolean | import("react/jsx-runtime").JSX.Element | Iterable<ReactNode> | null | number | string | undefined;
/** @private */
export interface TLUiContextMenuSubProps {
    id: string;
    children: ReactNode;
}
/** @private */
export declare function ContextMenuSubWithMenu({ id, children }: TLUiContextMenuSubProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=TldrawUiMenuSubmenu.d.ts.map