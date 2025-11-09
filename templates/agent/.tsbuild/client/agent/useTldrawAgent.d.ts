import { Editor } from 'tldraw';
import { TldrawAgent } from './TldrawAgent';
/**
 * Create a tldraw agent that can be prompted to edit the canvas.
 * The id is used to differentiate between multiple agents.
 * This starter only creates one agent, but you could create more if you wanted.
 *
 * @example
 * ```tsx
 * const agent = useTldrawAgent(editor)
 * agent.prompt({ message: 'Draw a snowman' })
 * ```
 *
 * @example
 * ```tsx
 * const agent1 = useTldrawAgent(editor, 'agent-1')
 * const agent2 = useTldrawAgent(editor, 'agent-2')
 * agent1.prompt({ message: 'Draw a snowman on the left' })
 * agent2.prompt({ message: 'Draw a snowman on the right' })
 * ```
 */
export declare function useTldrawAgent(editor: Editor, id?: string): TldrawAgent;
//# sourceMappingURL=useTldrawAgent.d.ts.map