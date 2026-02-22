import { z } from 'zod';
import type { TrackerClient } from '../tracker-client/index.js';
import type { ToolDefinition } from './types.js';
import { wrapExecute } from './types.js';

export function createQueueTools(client: TrackerClient): ToolDefinition[] {
  return [
    {
      name: 'queues_get_all',
      description: 'Get all available Yandex Tracker queues. Returns queue keys, names, and other metadata.',
      schema: z.object({
        per_page: z.number().optional().describe('Items per page'),
        page: z.number().optional().describe('Page number'),
      }),
      execute: wrapExecute(async () => {
        return client.queues.getAll();
      }),
    },
    {
      name: 'queue_get',
      description: 'Get details of a specific Yandex Tracker queue by its key',
      schema: z.object({
        queue_id: z.string().describe('Queue key (e.g., "MYQUEUE")'),
      }),
      execute: wrapExecute(async (args: { queue_id: string }) => {
        return client.queues.getData(args.queue_id);
      }),
    },
    {
      name: 'queue_get_local_fields',
      description: 'Get local (queue-specific) custom fields for a Yandex Tracker queue',
      schema: z.object({
        queue_id: z.string().describe('Queue key'),
      }),
      execute: wrapExecute(async (args: { queue_id: string }) => {
        return client.queues.getLocalFields(args.queue_id);
      }),
    },
    {
      name: 'queue_get_tags',
      description: 'Get all tags used in a specific Yandex Tracker queue',
      schema: z.object({
        queue_id: z.string().describe('Queue key'),
      }),
      execute: wrapExecute(async (args: { queue_id: string }) => {
        return client.queues.getTags(args.queue_id);
      }),
    },
    {
      name: 'queue_get_versions',
      description: 'Get all versions defined in a specific Yandex Tracker queue',
      schema: z.object({
        queue_id: z.string().describe('Queue key'),
      }),
      execute: wrapExecute(async (args: { queue_id: string }) => {
        return client.queues.getVersions(args.queue_id);
      }),
    },
  ];
}
