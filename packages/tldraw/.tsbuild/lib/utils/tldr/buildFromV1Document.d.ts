import { Editor } from '@tldraw/editor';
/** @internal */
export declare function buildFromV1Document(editor: Editor, _document: unknown): void;
/** @internal */
export interface TLV1Handle {
    id: string;
    index: number;
    point: number[];
    canBind?: boolean;
    bindingId?: string;
}
/** @internal */
export interface TLV1BaseBinding {
    id: string;
    toId: string;
    fromId: string;
}
/** @internal */
export declare enum TLV1ShapeType {
    Sticky = "sticky",
    Ellipse = "ellipse",
    Rectangle = "rectangle",
    Triangle = "triangle",
    Draw = "draw",
    Arrow = "arrow",
    Text = "text",
    Group = "group",
    Image = "image",
    Video = "video"
}
/** @internal */
export declare enum TLV1ColorStyle {
    White = "white",
    LightGray = "lightGray",
    Gray = "gray",
    Black = "black",
    Green = "green",
    Cyan = "cyan",
    Blue = "blue",
    Indigo = "indigo",
    Violet = "violet",
    Red = "red",
    Orange = "orange",
    Yellow = "yellow"
}
/** @internal */
export declare enum TLV1SizeStyle {
    Small = "small",
    Medium = "medium",
    Large = "large"
}
/** @internal */
export declare enum TLV1DashStyle {
    Draw = "draw",
    Solid = "solid",
    Dashed = "dashed",
    Dotted = "dotted"
}
/** @internal */
export declare enum TLV1AlignStyle {
    Start = "start",
    Middle = "middle",
    End = "end",
    Justify = "justify"
}
/** @internal */
export declare enum TLV1FontStyle {
    Script = "script",
    Sans = "sans",
    Serif = "serif",
    Mono = "mono"
}
/** @internal */
export interface TLV1ShapeStyles {
    color: TLV1ColorStyle;
    size: TLV1SizeStyle;
    dash: TLV1DashStyle;
    font?: TLV1FontStyle;
    textAlign?: TLV1AlignStyle;
    isFilled?: boolean;
    scale?: number;
}
/** @internal */
export interface TLV1BaseShape {
    id: string;
    parentId: string;
    childIndex: number;
    name: string;
    point: number[];
    assetId?: string;
    rotation?: number;
    children?: string[];
    isGhost?: boolean;
    isHidden?: boolean;
    isLocked?: boolean;
    isGenerated?: boolean;
    isAspectRatioLocked?: boolean;
    style: TLV1ShapeStyles;
    type: TLV1ShapeType;
    label?: string;
    handles?: Record<string, TLV1Handle>;
}
/** @internal */
export interface TLV1DrawShape extends TLV1BaseShape {
    type: TLV1ShapeType.Draw;
    points: number[][];
    isComplete: boolean;
}
/** @internal */
export interface TLV1RectangleShape extends TLV1BaseShape {
    type: TLV1ShapeType.Rectangle;
    size: number[];
    label?: string;
    labelPoint?: number[];
}
/** @internal */
export interface TLV1EllipseShape extends TLV1BaseShape {
    type: TLV1ShapeType.Ellipse;
    radius: number[];
    label?: string;
    labelPoint?: number[];
}
/** @internal */
export interface TLV1TriangleShape extends TLV1BaseShape {
    type: TLV1ShapeType.Triangle;
    size: number[];
    label?: string;
    labelPoint?: number[];
}
/** @internal */
export declare enum TLV1Decoration {
    Arrow = "arrow"
}
/** @internal */
export interface TLV1ArrowShape extends TLV1BaseShape {
    type: TLV1ShapeType.Arrow;
    bend: number;
    handles: {
        start: TLV1Handle;
        bend: TLV1Handle;
        end: TLV1Handle;
    };
    decorations?: {
        start?: TLV1Decoration;
        end?: TLV1Decoration;
        middle?: TLV1Decoration;
    };
    label?: string;
    labelPoint?: number[];
}
/** @internal */
export interface TLV1ArrowBinding extends TLV1BaseBinding {
    handleId: keyof TLV1ArrowShape['handles'];
    distance: number;
    point: number[];
}
/** @internal */
export type TLV1Binding = TLV1ArrowBinding;
/** @internal */
export interface TLV1ImageShape extends TLV1BaseShape {
    type: TLV1ShapeType.Image;
    size: number[];
    assetId: string;
}
/** @internal */
export interface TLV1VideoShape extends TLV1BaseShape {
    type: TLV1ShapeType.Video;
    size: number[];
    assetId: string;
    isPlaying: boolean;
    currentTime: number;
}
/** @internal */
export interface TLV1TextShape extends TLV1BaseShape {
    type: TLV1ShapeType.Text;
    text: string;
}
/** @internal */
export interface TLV1StickyShape extends TLV1BaseShape {
    type: TLV1ShapeType.Sticky;
    size: number[];
    text: string;
}
/** @internal */
export interface TLV1GroupShape extends TLV1BaseShape {
    type: TLV1ShapeType.Group;
    size: number[];
    children: string[];
}
/** @internal */
export type TLV1Shape = TLV1RectangleShape | TLV1EllipseShape | TLV1TriangleShape | TLV1DrawShape | TLV1ArrowShape | TLV1TextShape | TLV1GroupShape | TLV1StickyShape | TLV1ImageShape | TLV1VideoShape;
/** @internal */
export interface TLV1Page {
    id: string;
    name?: string;
    childIndex?: number;
    shapes: Record<string, TLV1Shape>;
    bindings: Record<string, TLV1Binding>;
}
/** @internal */
export interface TLV1Bounds {
    minX: number;
    minY: number;
    maxX: number;
    maxY: number;
    width: number;
    height: number;
    rotation?: number;
}
/** @internal */
export interface TLV1PageState {
    id: string;
    selectedIds: string[];
    camera: {
        point: number[];
        zoom: number;
    };
    brush?: TLV1Bounds | null;
    pointedId?: string | null;
    hoveredId?: string | null;
    editingId?: string | null;
    bindingId?: string | null;
}
/** @internal */
export declare enum TLV1AssetType {
    Image = "image",
    Video = "video"
}
/** @internal */
export interface TLV1ImageAsset extends TLV1BaseAsset {
    type: TLV1AssetType.Image;
    fileName: string;
    src: string;
    size: number[];
}
/** @internal */
export interface TLV1VideoAsset extends TLV1BaseAsset {
    type: TLV1AssetType.Video;
    fileName: string;
    src: string;
    size: number[];
}
/** @internal */
export interface TLV1BaseAsset {
    id: string;
    type: string;
}
/** @internal */
export type TLV1Asset = TLV1ImageAsset | TLV1VideoAsset;
/** @internal */
export interface TLV1Document {
    id: string;
    name: string;
    version: number;
    pages: Record<string, TLV1Page>;
    pageStates: Record<string, TLV1PageState>;
    assets: Record<string, TLV1Asset>;
}
//# sourceMappingURL=buildFromV1Document.d.ts.map