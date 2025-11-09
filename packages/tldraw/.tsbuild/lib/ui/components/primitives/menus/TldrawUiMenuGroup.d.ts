import { ReactNode } from 'react';
/** @public */
export interface TLUiMenuGroupProps<TranslationKey extends string = string> {
    id: string;
    /**
     * The label to display on the item. If it's a string, it will be translated. If it's an object, the keys will be used as the language keys and the values will be translated.
     */
    label?: TranslationKey | {
        [key: string]: TranslationKey;
    };
    className?: string;
    children?: ReactNode;
}
/** @public @react */
export declare function TldrawUiMenuGroup({ id, label, className, children }: TLUiMenuGroupProps): string | number | boolean | import("react/jsx-runtime").JSX.Element | Iterable<ReactNode> | null | undefined;
//# sourceMappingURL=TldrawUiMenuGroup.d.ts.map