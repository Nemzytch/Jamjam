import * as React from 'react';
import { TLErrorFallbackComponent } from './default-components/DefaultErrorFallback';
/** @public */
export interface TLErrorBoundaryProps {
    children: React.ReactNode;
    onError?: ((error: unknown) => void) | null;
    fallback: TLErrorFallbackComponent;
}
/** @public */
export declare class ErrorBoundary extends React.Component<React.PropsWithRef<React.PropsWithChildren<TLErrorBoundaryProps>>, {
    error: Error | null;
}> {
    static getDerivedStateFromError(error: Error): {
        error: Error;
    };
    state: {
        error: null;
    };
    componentDidCatch(error: unknown): void;
    render(): string | number | boolean | import("react/jsx-runtime").JSX.Element | Iterable<React.ReactNode> | null | undefined;
}
/** @internal */
export declare function OptionalErrorBoundary({ children, fallback, ...props }: Omit<TLErrorBoundaryProps, 'fallback'> & {
    fallback: TLErrorFallbackComponent;
}): string | number | boolean | import("react/jsx-runtime").JSX.Element | Iterable<React.ReactNode> | null | undefined;
//# sourceMappingURL=ErrorBoundary.d.ts.map