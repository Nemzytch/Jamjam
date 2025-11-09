import { SharedStyle, StyleProp } from '@tldraw/editor';
import * as React from 'react';
import { StyleValuesForUi } from '../../../styles';
import { TLUiTranslationKey } from '../../hooks/useTranslation/TLUiTranslationKey';
/** @public */
export interface StylePanelDropdownPickerProps<T extends string> {
    id: string;
    label?: TLUiTranslationKey | Exclude<string, TLUiTranslationKey>;
    uiType: string;
    stylePanelType: string;
    style: StyleProp<T>;
    value: SharedStyle<T>;
    items: StyleValuesForUi<T>;
    type: 'icon' | 'tool' | 'menu';
    onValueChange?(style: StyleProp<T>, value: T): void;
}
/** @public @react */
export declare const StylePanelDropdownPicker: <T extends string>(props: StylePanelDropdownPickerProps<T>) => React.JSX.Element;
/** @public @react */
export declare const StylePanelDropdownPickerInline: <T extends string>(props: StylePanelDropdownPickerProps<T>) => React.JSX.Element;
//# sourceMappingURL=StylePanelDropdownPicker.d.ts.map