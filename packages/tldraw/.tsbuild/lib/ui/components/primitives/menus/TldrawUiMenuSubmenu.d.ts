import { ReactNode } from 'react';
/** @public */
export interface TLUiMenuSubmenuProps<Translation extends string = string> {
    id: string;
    label?: Translation | {
        [key: string]: Translation;
    };
    disabled?: boolean;
    children: ReactNode;
    size?: 'tiny' | 'small' | 'medium' | 'wide';
}
/** @public @react */
export declare function TldrawUiMenuSubmenu<Translation extends string = string>({ id, disabled, label, size, children, }: TLUiMenuSubmenuProps<Translation>): string | number | boolean | import("react/jsx-runtime").JSX.Element | Iterable<ReactNode> | null | undefined;
/** @private */
export interface TLUiContextMenuSubProps {
    id: string;
    children: ReactNode;
}
/** @private */
export declare function ContextMenuSubWithMenu({ id, children }: TLUiContextMenuSubProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=TldrawUiMenuSubmenu.d.ts.map