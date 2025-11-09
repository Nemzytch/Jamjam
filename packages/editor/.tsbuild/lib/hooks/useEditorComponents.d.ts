import { ComponentType, ReactNode, RefAttributes } from 'react';
import { TLBrushProps } from '../components/default-components/DefaultBrush';
import { TLCanvasComponentProps } from '../components/default-components/DefaultCanvas';
import { TLCollaboratorHintProps } from '../components/default-components/DefaultCollaboratorHint';
import { TLCursorProps } from '../components/default-components/DefaultCursor';
import { TLErrorFallbackComponent } from '../components/default-components/DefaultErrorFallback';
import { TLGridProps } from '../components/default-components/DefaultGrid';
import { TLHandleProps } from '../components/default-components/DefaultHandle';
import { TLHandlesProps } from '../components/default-components/DefaultHandles';
import { TLScribbleProps } from '../components/default-components/DefaultScribble';
import { TLSelectionBackgroundProps } from '../components/default-components/DefaultSelectionBackground';
import { TLSelectionForegroundProps } from '../components/default-components/DefaultSelectionForeground';
import { TLShapeErrorFallbackComponent } from '../components/default-components/DefaultShapeErrorFallback';
import { TLShapeIndicatorProps } from '../components/default-components/DefaultShapeIndicator';
import { TLShapeIndicatorErrorFallbackComponent } from '../components/default-components/DefaultShapeIndicatorErrorFallback';
import { TLShapeWrapperProps } from '../components/default-components/DefaultShapeWrapper';
import { TLSnapIndicatorProps } from '../components/default-components/DefaultSnapIndictor';
/** @public */
export interface TLEditorComponents {
    Background?: ComponentType | null;
    Brush?: ComponentType<TLBrushProps> | null;
    Canvas?: ComponentType<TLCanvasComponentProps> | null;
    CollaboratorBrush?: ComponentType<TLBrushProps> | null;
    CollaboratorCursor?: ComponentType<TLCursorProps> | null;
    CollaboratorHint?: ComponentType<TLCollaboratorHintProps> | null;
    CollaboratorScribble?: ComponentType<TLScribbleProps> | null;
    CollaboratorShapeIndicator?: ComponentType<TLShapeIndicatorProps> | null;
    Cursor?: ComponentType<TLCursorProps> | null;
    Grid?: ComponentType<TLGridProps> | null;
    Handle?: ComponentType<TLHandleProps> | null;
    Handles?: ComponentType<TLHandlesProps> | null;
    InFrontOfTheCanvas?: ComponentType | null;
    LoadingScreen?: ComponentType | null;
    OnTheCanvas?: ComponentType | null;
    Overlays?: ComponentType | null;
    Scribble?: ComponentType<TLScribbleProps> | null;
    SelectionBackground?: ComponentType<TLSelectionBackgroundProps> | null;
    SelectionForeground?: ComponentType<TLSelectionForegroundProps> | null;
    ShapeIndicator?: ComponentType<TLShapeIndicatorProps> | null;
    ShapeIndicators?: ComponentType | null;
    ShapeWrapper?: ComponentType<TLShapeWrapperProps & RefAttributes<HTMLDivElement>> | null;
    SnapIndicator?: ComponentType<TLSnapIndicatorProps> | null;
    Spinner?: ComponentType<React.SVGProps<SVGSVGElement>> | null;
    SvgDefs?: ComponentType | null;
    ZoomBrush?: ComponentType<TLBrushProps> | null;
    ErrorFallback?: TLErrorFallbackComponent;
    ShapeErrorFallback?: TLShapeErrorFallbackComponent;
    ShapeIndicatorErrorFallback?: TLShapeIndicatorErrorFallbackComponent;
}
interface ComponentsContextProviderProps {
    overrides?: TLEditorComponents;
    children: ReactNode;
}
export declare function EditorComponentsProvider({ overrides, children, }: ComponentsContextProviderProps): import("react/jsx-runtime").JSX.Element;
/** @public */
export declare function useEditorComponents(): Required<TLEditorComponents>;
export {};
//# sourceMappingURL=useEditorComponents.d.ts.map