import { BaseBoxShapeUtil, TLEmbedShape, TLEmbedShapeProps, TLResizeInfo } from '@tldraw/editor';
import { TLEmbedDefinition } from '../../defaultEmbedDefinitions';
import { TLEmbedResult } from '../../utils/embeds/embeds';
/** @public */
export declare class EmbedShapeUtil extends BaseBoxShapeUtil<TLEmbedShape> {
    static type: "embed";
    static props: import("@tldraw/editor").RecordProps<TLEmbedShape>;
    static migrations: import("@tldraw/editor").TLPropsMigrations;
    private static embedDefinitions;
    static setEmbedDefinitions(embedDefinitions: readonly TLEmbedDefinition[]): void;
    getEmbedDefinitions(): readonly TLEmbedDefinition[];
    getEmbedDefinition(url: string): TLEmbedResult;
    getText(shape: TLEmbedShape): string;
    getAriaDescriptor(shape: TLEmbedShape): string | undefined;
    hideSelectionBoundsFg(shape: TLEmbedShape): boolean;
    canEdit(): boolean;
    canResize(shape: TLEmbedShape): boolean;
    canEditInReadonly(): boolean;
    getDefaultProps(): TLEmbedShape['props'];
    getGeometry(shape: TLEmbedShape): import("@tldraw/editor").Geometry2d;
    isAspectRatioLocked(shape: TLEmbedShape): boolean;
    onResize(shape: TLEmbedShape, info: TLResizeInfo<TLEmbedShape>): TLEmbedShape;
    component(shape: TLEmbedShape): import("react/jsx-runtime").JSX.Element | null;
    indicator(shape: TLEmbedShape): import("react/jsx-runtime").JSX.Element;
    getInterpolatedProps(startShape: TLEmbedShape, endShape: TLEmbedShape, t: number): TLEmbedShapeProps;
}
//# sourceMappingURL=EmbedShapeUtil.d.ts.map