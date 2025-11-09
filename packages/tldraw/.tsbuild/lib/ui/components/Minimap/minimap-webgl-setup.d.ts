export declare function setupWebGl(canvas: HTMLCanvasElement | null): {
    context: WebGL2RenderingContext;
    selectedShapes: {
        buffer: WebGLBuffer;
        vertices: Float32Array<ArrayBuffer>;
    };
    unselectedShapes: {
        buffer: WebGLBuffer;
        vertices: Float32Array<ArrayBuffer>;
    };
    viewport: {
        buffer: WebGLBuffer;
        vertices: Float32Array<ArrayBuffer>;
    };
    collaborators: {
        buffer: WebGLBuffer;
        vertices: Float32Array<ArrayBuffer>;
    };
    prepareTriangles(stuff: BufferStuff, len: number): void;
    drawTrianglesTransparently(len: number): void;
    drawTriangles(len: number): void;
    setFillColor(color: Float32Array): void;
    setCanvasPageBounds(bounds: Float32Array): void;
};
export type BufferStuff = ReturnType<typeof allocateBuffer>;
declare function allocateBuffer(context: WebGL2RenderingContext, size: number): {
    buffer: WebGLBuffer;
    vertices: Float32Array<ArrayBuffer>;
};
export declare function appendVertices(bufferStuff: BufferStuff, offset: number, data: Float32Array): void;
export {};
//# sourceMappingURL=minimap-webgl-setup.d.ts.map