import { BindingOnChangeOptions, BindingOnCreateOptions, BindingOnShapeChangeOptions, BindingOnShapeIsolateOptions, BindingUtil, Editor, TLArrowBinding, TLArrowBindingProps, TLArrowShape } from '@tldraw/editor';
/**
 * @public
 */
export declare class ArrowBindingUtil extends BindingUtil<TLArrowBinding> {
    static type: string;
    static props: import("@tldraw/editor").RecordProps<TLArrowBinding>;
    static migrations: import("@tldraw/editor").TLPropsMigrations;
    getDefaultProps(): Partial<TLArrowBindingProps>;
    onAfterCreate({ binding }: BindingOnCreateOptions<TLArrowBinding>): void;
    onAfterChange({ bindingAfter }: BindingOnChangeOptions<TLArrowBinding>): void;
    onAfterChangeFromShape({ shapeAfter, }: BindingOnShapeChangeOptions<TLArrowBinding>): void;
    onAfterChangeToShape({ binding, shapeBefore, shapeAfter, reason, }: BindingOnShapeChangeOptions<TLArrowBinding>): void;
    onBeforeIsolateFromShape({ binding, }: BindingOnShapeIsolateOptions<TLArrowBinding>): void;
}
/** @internal */
export declare function updateArrowTerminal({ editor, arrow, terminal, unbind, useHandle, }: {
    arrow: TLArrowShape;
    editor: Editor;
    terminal: 'end' | 'start';
    unbind?: boolean;
    useHandle?: boolean;
}): void;
//# sourceMappingURL=ArrowBindingUtil.d.ts.map