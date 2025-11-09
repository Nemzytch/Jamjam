import { Editor, TLShapeId } from '@tldraw/editor';
import React from 'react';
/** @public */
export declare function useEditablePlainText(shapeId: TLShapeId, type: string, text?: string): {
    handleBlur: () => void;
    handleChange: ({ plaintext }: {
        plaintext: string;
    }) => void;
    handleDoubleClick: (e: {
        nativeEvent: Event;
    } | Event) => void;
    handleFocus: () => void;
    handleInputPointerDown: (e: React.PointerEvent) => void;
    handleKeyDown: (e: KeyboardEvent) => void;
    handlePaste: (e: ClipboardEvent | React.ClipboardEvent<HTMLTextAreaElement>) => void;
    isEditing: boolean;
    isEmpty: boolean;
    isReadyForEditing: boolean;
    rInput: React.RefObject<HTMLTextAreaElement>;
};
/** @internal */
export declare function useIsReadyForEditing(editor: Editor, shapeId: TLShapeId): boolean;
/** @internal */
export declare function useEditableTextCommon(shapeId: TLShapeId): {
    handleBlur: () => void;
    handleDoubleClick: (e: {
        nativeEvent: Event;
    } | Event) => void;
    handleFocus: () => void;
    handleInputPointerDown: (e: React.PointerEvent) => void;
    handlePaste: (e: ClipboardEvent | React.ClipboardEvent<HTMLTextAreaElement>) => void;
    isEditing: boolean;
    isReadyForEditing: boolean;
};
//# sourceMappingURL=useEditablePlainText.d.ts.map