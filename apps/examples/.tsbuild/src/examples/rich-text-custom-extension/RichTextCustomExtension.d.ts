import 'tldraw/tldraw.css';
import './RichTextCustomExtension.css';
declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        wavy: {
            setWavy(): ReturnType;
            toggleWavy(): ReturnType;
            unsetWavy(): ReturnType;
        };
    }
}
export default function RichTextCustomExtensionExample(): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=RichTextCustomExtension.d.ts.map