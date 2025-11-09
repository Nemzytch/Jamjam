import { TLShape } from 'tldraw';
export interface TrayItem<T extends TLShape = TLShape> {
    id: string;
    emoji: string;
    label: string;
    shapeType: T['type'];
    shapeProps: Partial<T['props']>;
}
export declare const TRAY_ITEMS: TrayItem<TLShape>[];
//# sourceMappingURL=trayitems.d.ts.map