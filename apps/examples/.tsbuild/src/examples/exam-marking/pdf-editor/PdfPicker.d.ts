import { Box, TLAssetId, TLShapeId } from 'tldraw';
export interface PdfPage {
    src: string;
    bounds: Box;
    assetId: TLAssetId;
    shapeId: TLShapeId;
}
export interface Pdf {
    name: string;
    pages: PdfPage[];
    source: string | ArrayBuffer;
}
export declare function PdfPicker({ onOpenPdf }: {
    onOpenPdf(pdf: Pdf): void;
}): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=PdfPicker.d.ts.map