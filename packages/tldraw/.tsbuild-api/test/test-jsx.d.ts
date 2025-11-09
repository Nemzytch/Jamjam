import { TLAsset, TLAssetId, TLBinding, TLBindingId, TLDefaultBinding, TLDefaultShape, TLShapeId, TLShapePartial } from '@tldraw/editor';
import React from 'react';
interface CommonShapeProps {
    x?: number;
    y?: number;
    id?: TLShapeId;
    rotation?: number;
    isLocked?: number;
    ref?: string;
    children?: React.JSX.Element | React.JSX.Element[];
    opacity?: number;
}
type ShapeByType<Type extends TLDefaultShape['type']> = Extract<TLDefaultShape, {
    type: Type;
}>;
type FormatShapeProps<Props extends object> = {
    [K in keyof Props]?: Props[K] extends TLAssetId ? React.JSX.Element | TLAssetId : Props[K] extends null | TLAssetId ? null | React.JSX.Element | TLAssetId : Props[K];
};
type PropsForShape<Type extends string> = Type extends TLDefaultShape['type'] ? CommonShapeProps & FormatShapeProps<ShapeByType<Type>['props']> : CommonShapeProps & Record<string, unknown>;
type AssetByType<Type extends TLAsset['type']> = Extract<TLAsset, {
    type: Type;
}>;
type PropsForAsset<Type extends string> = Type extends TLAsset['type'] ? Partial<AssetByType<Type>['props']> : Record<string, unknown>;
interface CommonBindingProps {
    from?: string | TLShapeId;
    to: string | TLShapeId;
}
type BindingByType<Type extends TLBinding['type']> = Extract<TLBinding, {
    type: Type;
}>;
type PropsForBinding<Type extends string> = Type extends TLBinding['type'] ? CommonBindingProps & Partial<BindingByType<Type>['props']> : CommonBindingProps & Record<string, unknown>;
declare const tlAsset: { [K in TLAsset["type"]]: (props: PropsForAsset<K>) => null; } & Record<string, (props: PropsForAsset<string>) => null>;
declare const tlBinding: { [K in TLDefaultBinding["type"]]: (props: PropsForBinding<K>) => null; } & Record<string, (props: PropsForBinding<string>) => null>;
/**
 * TL - jsx helpers for creating tldraw shapes in test cases
 */
export declare const TL: {
    asset: typeof tlAsset;
    binding: typeof tlBinding;
} & { [K in TLDefaultShape["type"]]: (props: PropsForShape<K>) => null; } & Record<string, (props: PropsForShape<string>) => null>;
export declare function shapesFromJsx(shapes: Array<React.JSX.Element> | React.JSX.Element, idPrefix?: string): {
    assets: TLAsset[];
    bindings: {
        fromId: TLShapeId;
        id?: TLBindingId | undefined;
        meta?: Partial<import("@tldraw/editor").JsonObject> | undefined;
        props?: Partial<import("@tldraw/editor").TLArrowBindingProps | object> | undefined;
        toId: TLShapeId;
        type: string;
        typeName?: "binding" | undefined;
    }[];
    ids: Record<string, TLShapeId> & {
        bindings: Record<string, TLBindingId>;
    };
    shapes: TLShapePartial[];
};
export {};
//# sourceMappingURL=test-jsx.d.ts.map