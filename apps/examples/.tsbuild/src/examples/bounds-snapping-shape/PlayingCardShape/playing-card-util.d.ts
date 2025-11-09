import { BaseBoxShapeUtil, BoundsSnapGeometry, RecordProps, TLBaseShape } from 'tldraw';
type IPlayingCard = TLBaseShape<'PlayingCard', {
    w: number;
    h: number;
    suit: string;
}>;
export declare class PlayingCardUtil extends BaseBoxShapeUtil<IPlayingCard> {
    static type: "PlayingCard";
    static props: RecordProps<IPlayingCard>;
    isAspectRatioLocked(_shape: IPlayingCard): boolean;
    getDefaultProps(): IPlayingCard['props'];
    getBoundsSnapGeometry(shape: IPlayingCard): BoundsSnapGeometry;
    component(shape: IPlayingCard): import("react/jsx-runtime").JSX.Element;
    indicator(shape: IPlayingCard): import("react/jsx-runtime").JSX.Element;
}
export {};
//# sourceMappingURL=playing-card-util.d.ts.map