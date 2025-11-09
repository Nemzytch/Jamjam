import { Editor } from '@tldraw/editor';
import { BoxModel, VecModel } from '@tldraw/tlschema';
import { FocusedShape } from '../format/FocusedShape';
import { AgentIconType } from '../icons/AgentIcon';
export type ContextItem = ShapeContextItem | AreaContextItem | PointContextItem | ShapesContextItem;
export interface ShapeContextItem {
    type: 'shape';
    shape: FocusedShape;
    source: 'agent' | 'user';
}
export interface ShapesContextItem {
    type: 'shapes';
    shapes: FocusedShape[];
    source: 'agent' | 'user';
}
export interface AreaContextItem {
    type: 'area';
    bounds: BoxModel;
    source: 'agent' | 'user';
}
export interface PointContextItem {
    type: 'point';
    point: VecModel;
    source: 'agent' | 'user';
}
export declare const CONTEXT_TYPE_DEFINITIONS: Record<ContextItem['type'], {
    icon: AgentIconType;
    name(item: ContextItem, editor: Editor): string;
}>;
//# sourceMappingURL=ContextItem.d.ts.map