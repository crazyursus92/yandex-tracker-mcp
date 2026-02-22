import { z } from 'zod';
import type { TrackerClient } from '../tracker-client/index.js';
import type { ToolDefinition } from './types.js';
import { wrapExecute } from './types.js';

export function createBulkTools(client: TrackerClient): ToolDefinition[] {
  return [
    {
      name: 'bulk_update',
      description: 'Bulk update multiple Yandex Tracker issues at once (priority, assignee, tags)',
      schema: z.object({
        issues: z.array(z.string()).describe('Array of issue keys'),
        priority: z.string().optional().describe('Priority name'),
        assignee: z.string().optional().describe('Assignee login'),
        tags: z.object({
          add: z.array(z.string()).optional(),
          remove: z.array(z.string()).optional(),
        }).optional().describe('Tags to add or remove'),
      }),
      execute: wrapExecute(async (args: any) => {
        return client.bulkchange.update(args);
      }),
    },
    {
      name: 'bulk_transition',
      description: 'Bulk transition multiple Yandex Tracker issues to a new status',
      schema: z.object({
        issues: z.array(z.string()).describe('Array of issue keys'),
        transition: z.string().describe('Transition ID'),
        priority: z.string().optional().describe('Priority name'),
        comment: z.string().optional().describe('Comment for transition'),
      }),
      execute: wrapExecute(async (args: any) => {
        return client.bulkchange.transition(args);
      }),
    },
    {
      name: 'bulk_move',
      description: 'Bulk move multiple Yandex Tracker issues to another queue',
      schema: z.object({
        issues: z.array(z.string()).describe('Array of issue keys'),
        queue: z.string().describe('Target queue key'),
      }),
      execute: wrapExecute(async (args: any) => {
        return client.bulkchange.move(args);
      }),
    },
  ];
}
