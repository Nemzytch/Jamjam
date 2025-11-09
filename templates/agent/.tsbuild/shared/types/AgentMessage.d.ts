export interface AgentMessage {
    role: 'user' | 'assistant';
    content: AgentMessageContent[];
    priority: number;
}
export interface AgentMessageContent {
    type: 'text' | 'image';
    text?: string;
    image?: string;
}
//# sourceMappingURL=AgentMessage.d.ts.map