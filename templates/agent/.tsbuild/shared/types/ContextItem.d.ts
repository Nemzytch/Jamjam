import { BoxModel, Editor, VecModel } from 'tldraw';
import { AgentIconType } from '../../client/components/icons/AgentIcon';
import { SimpleShape } from '../format/SimpleShape';
export type ContextItem = ShapeContextItem | AreaContextItem | PointContextItem | ShapesContextItem;
export interface ShapeContextItem {
    type: 'shape';
    shape: SimpleShape;
    source: 'agent' | 'user';
}
export interface ShapesContextItem {
    type: 'shapes';
    shapes: SimpleShape[];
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