/** @public */
export declare function getSvgAsImage(svgString: string, options: {
    type: 'png' | 'jpeg' | 'webp';
    width: number;
    height: number;
    quality?: number;
    pixelRatio?: number;
}): Promise<Blob | null>;
//# sourceMappingURL=getSvgAsImage.d.ts.map