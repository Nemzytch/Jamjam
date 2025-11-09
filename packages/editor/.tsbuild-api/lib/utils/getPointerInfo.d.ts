import { Editor } from '../editor/Editor';
/** @public */
export declare function getPointerInfo(editor: Editor, e: PointerEvent | React.PointerEvent): {
    accelKey: boolean;
    altKey: boolean;
    button: number;
    ctrlKey: boolean;
    isPen: boolean;
    metaKey: boolean;
    point: {
        x: number;
        y: number;
        z: number;
    };
    pointerId: number;
    shiftKey: boolean;
};
//# sourceMappingURL=getPointerInfo.d.ts.map