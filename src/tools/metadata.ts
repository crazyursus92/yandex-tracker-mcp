import { z } from 'zod';
import type { TrackerClient } from '../tracker-client/index.js';
import type { ToolDefinition } from './types.js';
import { wrapExecute } from './types.js';

export function createMetadataTools(client: TrackerClient): ToolDefinition[] {
  return [
    {
      name: 'get_statuses',
      description: 'Get all available statuses in Yandex Tracker that can be used in issues',
      schema: z.object({}),
      execute: wrapExecute(async () => {
        return client.request<any[]>('GET', '/v2/statuses');
      }),
    },
    {
      name: 'get_issue_types',
      description: 'Get all issue types available in Yandex Tracker',
      schema: z.object({}),
      execute: wrapExecute(async () => {
        return client.request<any[]>('GET', '/v2/issuetypes');
      }),
    },
    {
      name: 'get_priorities',
      description: 'Get all priorities available in Yandex Tracker',
      schema: z.object({}),
      execute: wrapExecute(async () => {
        return client.request<any[]>('GET', '/v2/priorities');
      }),
    },
    {
      name: 'get_global_fields',
      description: 'Get all global fields available in Yandex Tracker that can be used in issues',
      schema: z.object({}),
      execute: wrapExecute(async () => {
        return client.request<any[]>('GET', '/v2/fields');
      }),
    },
  ];
}
