import 'tldraw/tldraw.css';
import './OutlinedTextExample.css';
declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        outline: {
            setOutline(): ReturnType;
            toggleOutline(): ReturnType;
            unsetOutline(): ReturnType;
        };
    }
}
export default function OutlinedTextExample(): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=OutlinedTextExample.d.ts.map