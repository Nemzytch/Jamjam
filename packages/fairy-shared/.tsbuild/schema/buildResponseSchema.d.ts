import z from 'zod';
import { AgentAction } from '../types/AgentAction';
/**
 * Build the JSON schema for the agent's response format.
 */
export declare function buildResponseSchema(availableActionTypes: AgentAction['_type'][]): z.core.JSONSchema.JSONSchema;
//# sourceMappingURL=buildResponseSchema.d.ts.map