import { z } from 'zod';
import type { TrackerClient } from '../tracker-client/index.js';
import type { ToolDefinition } from './types.js';
import { wrapExecute } from './types.js';

export function createTransitionTools(client: TrackerClient): ToolDefinition[] {
  return [
    {
      name: 'issue_get_transitions',
      description: 'Get available status transitions for a Yandex Tracker issue. Returns a list of possible transitions with their IDs and target statuses.',
      schema: z.object({
        issue_id: z.string().describe('Issue key (e.g., "MYQUEUE-42")'),
      }),
      execute: wrapExecute(async (args: { issue_id: string }) => {
        return client.issues.getTransitions(args.issue_id);
      }),
    },
    {
      name: 'issue_execute_transition',
      description: 'Execute a status transition on a Yandex Tracker issue. Use issue_get_transitions first to get available transition IDs.',
      schema: z.object({
        issue_id: z.string().describe('Issue key'),
        transition_id: z.string().describe('Transition ID (get from issue_get_transitions)'),
        comment: z.string().optional().describe('Comment for the transition'),
        resolution: z.string().optional().describe('Resolution (e.g., "fixed", "wontFix")'),
      }),
      execute: wrapExecute(async (args: { issue_id: string; transition_id: string; comment?: string; resolution?: string }) => {
        await client.issues.executeTransition(args.issue_id, args.transition_id, {
          comment: args.comment,
          resolution: args.resolution,
        });
        return { success: true, message: 'Transition executed' };
      }),
    },
  ];
}
