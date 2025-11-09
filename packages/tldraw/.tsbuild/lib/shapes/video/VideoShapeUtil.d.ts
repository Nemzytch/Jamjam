import { BaseBoxShapeUtil, SvgExportContext, TLVideoShape } from '@tldraw/editor';
/** @public */
export interface VideoShapeOptions {
    /**
     * Should videos play automatically?
     */
    autoplay: boolean;
}
/** @public */
export declare class VideoShapeUtil extends BaseBoxShapeUtil<TLVideoShape> {
    static type: "video";
    static props: import("@tldraw/editor").RecordProps<TLVideoShape>;
    static migrations: import("@tldraw/editor").TLPropsMigrations;
    options: VideoShapeOptions;
    canEdit(): boolean;
    isAspectRatioLocked(): boolean;
    getDefaultProps(): TLVideoShape['props'];
    getAriaDescriptor(shape: TLVideoShape): string;
    component(shape: TLVideoShape): import("react/jsx-runtime").JSX.Element;
    indicator(shape: TLVideoShape): import("react/jsx-runtime").JSX.Element;
    toSvg(shape: TLVideoShape, ctx: SvgExportContext): Promise<import("react/jsx-runtime").JSX.Element | null>;
}
//# sourceMappingURL=VideoShapeUtil.d.ts.map