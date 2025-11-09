import { Editor } from 'tldraw';
import { SlideShape } from './SlideShapeUtil';
export declare const $currentSlide: import("tldraw").Atom<SlideShape | null, unknown>;
export declare function moveToSlide(editor: Editor, slide: SlideShape): void;
export declare function useSlides(): SlideShape[];
export declare function useCurrentSlide(): SlideShape | null;
export declare function getSlides(editor: Editor): SlideShape[];
//# sourceMappingURL=useSlides.d.ts.map