export declare function setupWebGl(canvas: HTMLCanvasElement | null): {
    collaborators: {
        buffer: WebGLBuffer;
        vertices: Float32Array<ArrayBuffer>;
    };
    context: WebGL2RenderingContext;
    drawTriangles(len: number): void;
    drawTrianglesTransparently(len: number): void;
    prepareTriangles(stuff: BufferStuff, len: number): void;
    selectedShapes: {
        buffer: WebGLBuffer;
        vertices: Float32Array<ArrayBuffer>;
    };
    setCanvasPageBounds(bounds: Float32Array): void;
    setFillColor(color: Float32Array): void;
    unselectedShapes: {
        buffer: WebGLBuffer;
        vertices: Float32Array<ArrayBuffer>;
    };
    viewport: {
        buffer: WebGLBuffer;
        vertices: Float32Array<ArrayBuffer>;
    };
};
export type BufferStuff = ReturnType<typeof allocateBuffer>;
declare function allocateBuffer(context: WebGL2RenderingContext, size: number): {
    buffer: WebGLBuffer;
    vertices: Float32Array<ArrayBuffer>;
};
export declare function appendVertices(bufferStuff: BufferStuff, offset: number, data: Float32Array): void;
export {};
//# sourceMappingURL=minimap-webgl-setup.d.ts.map