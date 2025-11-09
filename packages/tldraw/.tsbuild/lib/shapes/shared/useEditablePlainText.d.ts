import { Editor, TLShapeId } from '@tldraw/editor';
import React from 'react';
/** @public */
export declare function useEditablePlainText(shapeId: TLShapeId, type: string, text?: string): {
    handleFocus: () => void;
    handleBlur: () => void;
    handleInputPointerDown: (e: React.PointerEvent) => void;
    handleDoubleClick: (e: Event | {
        nativeEvent: Event;
    }) => void;
    handlePaste: (e: ClipboardEvent | React.ClipboardEvent<HTMLTextAreaElement>) => void;
    isEditing: boolean;
    isReadyForEditing: boolean;
    rInput: React.RefObject<HTMLTextAreaElement>;
    handleKeyDown: (e: KeyboardEvent) => void;
    handleChange: ({ plaintext }: {
        plaintext: string;
    }) => void;
    isEmpty: boolean;
};
/** @internal */
export declare function useIsReadyForEditing(editor: Editor, shapeId: TLShapeId): boolean;
/** @internal */
export declare function useEditableTextCommon(shapeId: TLShapeId): {
    handleFocus: () => void;
    handleBlur: () => void;
    handleInputPointerDown: (e: React.PointerEvent) => void;
    handleDoubleClick: (e: Event | {
        nativeEvent: Event;
    }) => void;
    handlePaste: (e: ClipboardEvent | React.ClipboardEvent<HTMLTextAreaElement>) => void;
    isEditing: boolean;
    isReadyForEditing: boolean;
};
//# sourceMappingURL=useEditablePlainText.d.ts.map