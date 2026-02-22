import { z } from 'zod';
import type { TrackerClient } from '../tracker-client/index.js';
import type { ToolDefinition } from './types.js';
import { wrapExecute } from './types.js';

export function createUserTools(client: TrackerClient): ToolDefinition[] {
  return [
    {
      name: 'user_get_current',
      description: 'Get information about the current authenticated Yandex Tracker user',
      schema: z.object({}),
      execute: wrapExecute(async () => {
        return client.users.getCurrent();
      }),
    },
    {
      name: 'user_get',
      description: 'Get information about a specific Yandex Tracker user by login or UID',
      schema: z.object({
        user_id: z.string().describe('User login or UID'),
      }),
      execute: wrapExecute(async (args: { user_id: string }) => {
        return client.users.get(args.user_id);
      }),
    },
    {
      name: 'users_search',
      description: 'Search for Yandex Tracker users by login, email, or name',
      schema: z.object({
        login_or_email_or_name: z.string().describe('Search query (login, email, or name)'),
      }),
      execute: wrapExecute(async (args: { login_or_email_or_name: string }) => {
        return client.users.search(args.login_or_email_or_name);
      }),
    },
    {
      name: 'users_get_all',
      description: 'Get all users registered in the Yandex Tracker organization',
      schema: z.object({
        page: z.number().optional().describe('Page number'),
        per_page: z.number().optional().describe('Items per page'),
      }),
      execute: wrapExecute(async (args: { page?: number; per_page?: number }) => {
        return client.users.getAll(args.page, args.per_page);
      }),
    },
  ];
}
