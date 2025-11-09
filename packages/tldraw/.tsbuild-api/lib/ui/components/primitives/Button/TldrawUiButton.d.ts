import * as React from 'react';
/** @public */
export interface TLUiButtonProps extends React.HTMLAttributes<HTMLButtonElement> {
    disabled?: boolean;
    isActive?: boolean;
    type: 'danger' | 'help' | 'icon' | 'low' | 'menu' | 'normal' | 'primary' | 'tool';
}
/** @public @react */
export declare const TldrawUiButton: React.ForwardRefExoticComponent<TLUiButtonProps & React.RefAttributes<HTMLButtonElement>>;
//# sourceMappingURL=TldrawUiButton.d.ts.map