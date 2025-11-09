import { ReactNode } from 'react';
export declare const SLIDE_SIZE: {
    x: number;
    y: number;
    w: number;
    h: number;
};
export declare const SLIDE_MARGIN = 100;
interface Slide {
    id: string;
    index: number;
    name: string;
}
declare class SlidesManager {
    private _slides;
    getCurrentSlides(): Slide[];
    private _currentSlideId;
    getCurrentSlideId(): string;
    getCurrentSlide(): Slide;
    setCurrentSlide(id: string): void;
    moveBy(delta: number): void;
    nextSlide(): void;
    prevSlide(): void;
    newSlide(index: number): {
        id: string;
        index: number;
        name: string;
    };
}
export declare const SlidesProvider: ({ children }: {
    children: ReactNode;
}) => import("react/jsx-runtime").JSX.Element;
export declare function useSlides(): SlidesManager;
export {};
//# sourceMappingURL=SlidesManager.d.ts.map